"""Render the standalone Spanish manual and its source manifest."""
from argparse import ArgumentParser
from base64 import b64encode
from hashlib import sha256
from html import escape
import json
from pathlib import Path
import re

OUT = Path(__file__).resolve().parent
ROOT = OUT.parent
CONTENT = json.loads((OUT / 'contenido_manual.json').read_text(encoding='utf-8'))
MIME_TYPES = {'.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2'}


def anchor(path):
    return 'archivo-' + re.sub(r'[^a-zA-Z0-9]+', '-', path).strip('-')


def embed_asset(match):
    path = ROOT / match[1]
    data = b64encode(path.read_bytes()).decode('ascii')
    return f'data:{MIME_TYPES[path.suffix]};base64,{data}'


def function_line(lines, name):
    name = re.escape(name)
    pattern = re.compile(rf'\b(?:function|const|let)\s+{name}\b|\b{name}\s*:')
    return next((number for number, line in enumerate(lines, 1) if pattern.search(line)), '—')


def listing(path, meta, lines, number, count):
    output = [
        f'<section class="file-section" id="{anchor(path["path"])}">',
        f'<p class="eyebrow">Archivo {number} de {count}</p>',
        f'<h2>{escape(Path(path["path"]).name)}</h2>',
        f'<p class="file-label">{escape(path["path"])}</p>',
        f'<p class="lead">{escape(meta["summary"])}</p>',
    ]
    for key, label in [('props', 'Entradas'), ('state', 'Estado')]:
        if meta.get(key):
            output.append(f'<p><b>{label}.</b> {escape(meta[key])}</p>')
    if meta.get('details'):
        output.extend(['<ul>', *(f'<li>{escape(detail)}</li>' for detail in meta['details']), '</ul>'])
    if meta.get('functions'):
        output.append('<h3>Funciones y elementos</h3><table><thead><tr><th>Nombre</th><th>Responsabilidad</th><th>Línea</th></tr></thead><tbody>')
        for name, description in meta['functions'].items():
            output.append(f'<tr><td><code>{escape(name)}</code></td><td>{escape(description)}</td><td>{function_line(lines, name)}</td></tr>')
        output.append('</tbody></table>')
    output.extend([
        f'<p class="file-meta">{path["lines"]} líneas · SHA-256 <code>{path["sha256"]}</code></p>',
        f'<div class="source" data-source-path="{escape(path["path"])}">',
    ])
    for number, line in enumerate(lines, 1):
        output.append(f'<div class="source-line"><span class="line-number" aria-hidden="true">{number}</span><span class="source-text">{escape(line) if line else "&#8203;"}</span></div>')
    output.append('</div><p class="small"><a href="#indice-archivos">Volver al índice de archivos</a></p></section>')
    return '\n'.join(output)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--fecha', required=True, help='Fecha de edición en formato DD/MM/AAAA')
    args = parser.parse_args()
    template = (OUT / 'plantilla_manual.html').read_text(encoding='utf-8')
    source_paths = {path.relative_to(ROOT).as_posix() for path in (ROOT / 'src').rglob('*') if path.is_file()}
    missing = source_paths - CONTENT.keys()
    if missing:
        raise ValueError(f'Archivos sin documentar: {sorted(missing)}')
    manifest = {'date': args.fecha, 'source_files': len(CONTENT), 'source_lines': 0, 'unit_tests': 0, 'files': []}
    listings = []
    rows = []
    for index, (path, meta) in enumerate(CONTENT.items(), 1):
        raw = (ROOT / path).read_bytes()
        lines = raw.decode('utf-8').splitlines()
        entry = {'path': path, 'bytes': len(raw), 'lines': len(lines), 'sha256': sha256(raw).hexdigest()}
        manifest['files'].append(entry)
        manifest['source_lines'] += len(lines)
        if path.startswith('tests/'):
            manifest['unit_tests'] += sum(bool(re.match(r"\s*test\(", line)) for line in lines)
        rows.append(f'<tr><td><a href="#{anchor(path)}">{escape(path)}</a></td><td>{escape(meta["summary"])}</td></tr>')
        listings.append(listing(entry, meta, lines, index, len(CONTENT)))
    index_table = '<table><thead><tr><th>Ruta</th><th>Responsabilidad</th></tr></thead><tbody>' + '\n'.join(rows) + '</tbody></table>'
    document = re.sub(r'{{asset:([^}]+)}}', embed_asset, template)
    document = (document.replace('{{date}}', escape(args.fecha))
                .replace('{{files}}', str(manifest['source_files']))
                .replace('{{lines}}', str(manifest['source_lines']))
                .replace('<!--file-index-->', index_table)
                .replace('<!--file-listings-->', '\n'.join(listings)))
    (OUT / 'UMBRA-manual-completo.html').write_text(document, encoding='utf-8', newline='\n')
    (OUT / 'manifiesto.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')
    print(f"{manifest['source_files']} archivos, {manifest['source_lines']} líneas")


if __name__ == '__main__':
    main()
