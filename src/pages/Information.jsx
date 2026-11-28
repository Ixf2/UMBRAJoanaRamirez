import { Link } from 'react-router'
import './Privacy.css'
import Icon from '../components/icon/Icon.jsx'
import './Help.css'


export function Help() {
  const questions = [
    {
      question: '¿Cómo navego por UMBRA?',
      answer: 'Utiliza el menú superior para acceder a las secciones de la aplicación. También puedes utilizar la barra inferior para navegar entre Inicio, Biblioteca, Inspiración y Perfil.'
    },
    {
      question: '¿Necesito iniciar sesión?',
      answer: 'Sí. Para crear, guardar y gestionar tus personajes necesitas registrarte e iniciar sesión con tu cuenta de UMBRA.'
    },
    {
      question: '¿Dónde se guardan mis personajes?',
      answer: 'Tus fichas se almacenan en MariaDB a través del servidor Spring Boot. Puedes consultar tu biblioteca desde otro navegador o dispositivo utilizando tu cuenta, siempre que tenga acceso al servidor.'
    },
    {
      question: '¿Cómo creo un personaje?',
      answer: 'Accede a Biblioteca y selecciona Crear personaje. Introduce el nombre, la historia, la personalidad y los atributos. Después guarda la ficha para añadirla a tu biblioteca.'
    },
    {
      question: '¿Cómo edito o elimino una ficha?',
      answer: 'Abre un personaje desde Biblioteca. En su ficha encontrarás las opciones de favoritos, editar, duplicar y eliminar. Antes de eliminar un personaje se solicita confirmación.'
    },
    {
      question: '¿Qué diferencia hay entre público y privado?',
      answer: 'Un personaje privado pertenece a tu biblioteca personal. Si lo configuras como público, otras personas podrán consultar su ficha desde el catálogo público.'
    },
    {
      question: '¿Cómo funciona Inspiración?',
      answer: 'Inspiración genera propuestas aleatorias de personajes. Puedes modificar los campos, bloquear los que quieras conservar y generar nuevas combinaciones antes de guardar el resultado.'
    },
    {
      question: '¿Puedo hacer copias de seguridad?',
      answer: 'Sí. Desde Perfil puedes exportar tus personajes a un archivo JSON e importar copias anteriores. La exportación actual no incluye automáticamente los retratos almacenados en MariaDB.'
    },
    {
      question: '¿Qué ocurre si pierdo la conexión?',
      answer: 'UMBRA puede avisarte cuando se pierde la conexión. Las operaciones que necesitan consultar o modificar MariaDB requieren que el servidor esté disponible.'
    },
    {
      question: '¿Cómo recupero mi contraseña?',
      answer: 'La recuperación mediante código corresponde a las cuentas locales de versiones anteriores. No restablece la contraseña de las cuentas actuales del servidor. Si no puedes acceder, necesitarás un mecanismo de recuperación del backend.'
    },
    {
      question: '¿Cómo mejoro la accesibilidad?',
      answer: 'Desde Perfil puedes entrar en Accesibilidad para configurar el tamaño del texto, el contraste, la apariencia, la navegación con teclado y las opciones de lectura.'
    }
  ]

  return (
    <section
      className="information-page help-page"
      aria-labelledby="help-title"
    >
      <header className="help-hero">
        <div className="help-hero-emblem">
          <Icon name="book" size={38} />
        </div>

        <p className="help-eyebrow">
          ✦ UMBRA · ARCHIVO DE CONOCIMIENTO ✦
        </p>

        <h2 id="help-title">
          Centro de ayuda
        </h2>

        <p className="help-hero-description">
          Toda leyenda comienza con una pregunta.
          Descubre cómo explorar UMBRA, crear personajes
          y conservar tus historias.
        </p>

        <div className="help-ornament" aria-hidden="true">
          <span>✧</span>
        </div>
      </header>

      <section
        className="help-start"
        aria-labelledby="help-start-title"
      >
        <div className="help-section-heading">
          <p className="help-eyebrow">
            ✦ COMIENZA TU AVENTURA
          </p>

          <h3 id="help-start-title">
            Explora UMBRA
          </h3>
        </div>

        <div className="help-navigation-grid">
          <Link className="help-navigation-card" to="/registro">
            <span className="help-navigation-icon">
              <Icon name="user-plus" size={25} />
            </span>

            <strong>Crear una cuenta</strong>

            <span>
              Regístrate para empezar a crear personajes.
            </span>

            <span className="help-card-arrow" aria-hidden="true">
              →
            </span>
          </Link>

          <Link className="help-navigation-card" to="/biblioteca">
            <span className="help-navigation-icon">
              <Icon name="book" size={25} />
            </span>

            <strong>Mi biblioteca</strong>

            <span>
              Consulta y organiza tus personajes.
            </span>

            <span className="help-card-arrow" aria-hidden="true">
              →
            </span>
          </Link>

          <Link className="help-navigation-card" to="/inspiracion">
            <span className="help-navigation-icon">
              <Icon name="sparkle" size={25} />
            </span>

            <strong>Inspiración</strong>

            <span>
              Descubre ideas para nuevas historias.
            </span>

            <span className="help-card-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </section>

      <section
        className="help-faq"
        aria-labelledby="help-faq-title"
      >
        <div className="help-section-heading">
          <p className="help-eyebrow">
            ✧ GUÍA DEL AVENTURERO
          </p>

          <h3 id="help-faq-title">
            Preguntas frecuentes
          </h3>

          <p>
            Selecciona una pregunta para descubrir su respuesta.
          </p>
        </div>

        <div className="help-questions">
          {questions.map((item, index) => (
            <details className="help-question" key={item.question}>
              <summary>
                <span className="help-question-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="help-question-title">
                  {item.question}
                </span>

                <span
                  className="help-question-indicator"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>

              <div className="help-answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <footer className="help-footer">
        <p className="help-eyebrow">
          ✦ TU HISTORIA CONTINÚA
        </p>

        <h3>
          Personaliza tu aventura
        </h3>

        <p>
          Adapta la apariencia y la lectura de UMBRA
          a tus necesidades.
        </p>

        <div className="help-footer-actions">
          <Link className="primary-button" to="/accesibilidad">
            <Icon name="contrast" size={19} />
            Accesibilidad
          </Link>

          <Link className="secondary-button" to="/inicio">
            <Icon name="home" size={19} />
            Volver a Inicio
          </Link>
        </div>
      </footer>
    </section>
  )
}



export function Privacy() {
  return (
    <section className="information-page privacy-page">
      <header className="privacy-intro">
        <p className="privacy-eyebrow">
          ✦ UMBRA · EL ARCHIVO PROTEGIDO
        </p>

        <h2>Tu historia, tus decisiones</h2>

        <p>
          Conoce cómo se gestionan tus datos,
          tus personajes y las preferencias
          de tu experiencia en UMBRA.
        </p>
      </header>

      <div className="privacy-grid">
        <section className="privacy-card">
          <div className="privacy-card-heading">
            <span className="privacy-symbol" aria-hidden="true">
              ✧
            </span>
            <h2>Cuenta y sesión</h2>
          </div>

          <p>
            Al registrarte, UMBRA envía tu nombre de usuario,
            correo electrónico y contraseña al servidor para
            crear tu cuenta. Al iniciar sesión, envía tu correo
            y contraseña para comprobar el acceso.
            El navegador usa una cookie de sesión para
            identificarte. Puedes cerrar la sesión desde Perfil.
          </p>

          <p>
            La recuperación mediante código solo funciona
            con las cuentas locales de versiones anteriores.
          </p>
        </section>

        <section className="privacy-card">
          <div className="privacy-card-heading">
            <span className="privacy-symbol" aria-hidden="true">
              ✦
            </span>
            <h2>Personajes y visibilidad</h2>
          </div>

          <p>
            El servidor guarda en MariaDB tus fichas,
            favoritos y los retratos que subes.
            Puedes consultar tu biblioteca al iniciar sesión
            con la misma cuenta en otro navegador o dispositivo.
          </p>

          <p>
            Las fichas privadas aparecen en tu biblioteca personal.
            Las fichas públicas pueden mostrarse en el catálogo
            para que otras personas consulten su contenido y retrato.
            Puedes cambiar la visibilidad, editar o eliminar
            una ficha desde tu biblioteca. Usa imágenes que
            tengas permiso para utilizar.
          </p>
        </section>

        <section className="privacy-card">
          <div className="privacy-card-heading">
            <span className="privacy-symbol" aria-hidden="true">
              ✧
            </span>
            <h2>Preferencias del navegador</h2>
          </div>

          <p>
            Los ajustes de apariencia y accesibilidad se guardan
            en este navegador por perfil, incluido un perfil
            para visitantes. Si borras los datos del sitio,
            se restablecen esos ajustes y tendrás que volver
            a iniciar sesión para acceder a tu biblioteca.
          </p>
        </section>

        <section className="privacy-card">
          <div className="privacy-card-heading">
            <span className="privacy-symbol" aria-hidden="true">
              ✦
            </span>
            <h2>Copias de seguridad</h2>
          </div>

          <p>
            En Perfil puedes descargar una copia JSON con
            los datos de tus fichas y sus favoritos.
            El archivo puede contener historias y otros datos
            que hayas escrito en las fichas. La exportación
            excluye las credenciales de la cuenta y los archivos
            de retratos almacenados en MariaDB.
          </p>
        </section>
      </div>

      <footer className="privacy-footer">
        <p>
          ✦ Tus historias merecen un lugar donde conservarse.
        </p>

        <Link className="secondary-button privacy-profile-link" to="/perfil">
          Ir a Perfil
        </Link>
      </footer>
    </section>
  )
}


export function NotFound() {
  return <section className="information-page error-page">
    <p className="error-code" aria-hidden="true">404</p>
    <h2>Este camino no lleva a ninguna historia</h2>
    <p>La dirección no existe o ha cambiado. Puedes volver a Inicio o consultar Ayuda para continuar.</p>
    <Link className="primary-button" to="/inicio">Volver a Inicio</Link>
    <Link className="secondary-button" to="/ayuda">Consultar Ayuda</Link>
  </section>
}
