/* Datos del currículo. Edita aquí los módulos y recursos. */
const CURRICULUM = [
  {
    "week": 1,
    "phase": "fase1",
    "title": "Entorno de desarrollo y Git",
    "activity": "Lee Introduction, Prerequisites y Git Basics; configura editor y terminal; practica commits y ramas.",
    "project": "Repositorio con README y tres commits.",
    "objective": "Explica cómo recuperar un cambio y trabajar en una rama.",
    "primary": "https://www.theodinproject.com/paths/foundations/courses/foundations",
    "resources": [
      {
        "label": "GitHub Skills",
        "url": "https://skills.github.com/"
      }
    ]
  },
  {
    "week": 2,
    "phase": "fase1",
    "title": "HTML semántico",
    "activity": "Completa HTML Foundations y Recipes; usa enlaces, listas e imágenes con texto alternativo.",
    "project": "Sitio Recipes.",
    "objective": "Navegación funcional y HTML semántico.",
    "primary": "https://www.theodinproject.com/paths/foundations/courses/foundations",
    "resources": []
  },
  {
    "week": 3,
    "phase": "fase1",
    "title": "CSS y Flexbox",
    "activity": "Estudia cascade, box model y Flexbox; completa Landing Page.",
    "project": "Landing page.",
    "objective": "Comprueba el diseño en móvil y escritorio.",
    "primary": "https://www.theodinproject.com/paths/foundations/courses/foundations",
    "resources": []
  },
  {
    "week": 4,
    "phase": "fase1",
    "title": "JavaScript básico",
    "activity": "Practica variables, funciones, condicionales y resolución de problemas; Rock Paper Scissors.",
    "project": "Juego en consola.",
    "objective": "Explica las reglas y prueba casos límite.",
    "primary": "https://www.theodinproject.com/paths/foundations/courses/foundations",
    "resources": []
  },
  {
    "week": 5,
    "phase": "fase1",
    "title": "DOM y eventos",
    "activity": "Practica arrays, bucles, DOM y eventos; completa Etch-a-Sketch.",
    "project": "Dibujo interactivo.",
    "objective": "La interfaz responde sin errores de consola.",
    "primary": "https://www.theodinproject.com/paths/foundations/courses/foundations",
    "resources": []
  },
  {
    "week": 6,
    "phase": "fase1",
    "title": "Calculadora",
    "activity": "Repasa objetos, funciones y depuración; completa Calculator.",
    "project": "Calculadora.",
    "objective": "Prueba operaciones, reinicio y división por cero.",
    "primary": "https://www.theodinproject.com/paths/foundations/courses/foundations",
    "resources": []
  },
  {
    "week": 7,
    "phase": "fase1",
    "title": "HTML/CSS intermedio",
    "activity": "Estudia formularios, grid y diseño adaptable; selecciona los proyectos Sign-up Form y Admin Dashboard.",
    "project": "Formulario y dashboard sencillo.",
    "objective": "Etiquetas accesibles y validación básica.",
    "primary": "https://www.theodinproject.com/paths/full-stack-javascript/courses/intermediate-html-and-css",
    "resources": []
  },
  {
    "week": 8,
    "phase": "fase1",
    "title": "Objetos y organización",
    "activity": "Estudia objetos, constructores y módulos; completa Library.",
    "project": "Biblioteca interactiva.",
    "objective": "Agrega y elimina libros sin recargar.",
    "primary": "https://www.theodinproject.com/paths/full-stack-javascript/courses/javascript",
    "resources": []
  },
  {
    "week": 9,
    "phase": "fase1",
    "title": "Módulos y herramientas",
    "activity": "Practica clases, npm, módulos y bundler; construye Todo List.",
    "project": "Lista de tareas.",
    "objective": "Separa datos, lógica y presentación.",
    "primary": "https://www.theodinproject.com/paths/full-stack-javascript/courses/javascript",
    "resources": []
  },
  {
    "week": 10,
    "phase": "fase1",
    "title": "APIs y asincronía",
    "activity": "Estudia promesas, async/await, JSON y fetch; completa Weather App.",
    "project": "Aplicación meteorológica.",
    "objective": "Maneja carga, errores y respuestas vacías.",
    "primary": "https://www.theodinproject.com/paths/full-stack-javascript/courses/javascript",
    "resources": []
  },
  {
    "week": 11,
    "phase": "fase1",
    "title": "Testing y algoritmos",
    "activity": "Selecciona ejercicios de recursión, estructuras de datos y testing; practica Jest según el curso.",
    "project": "Ejercicios con tests.",
    "objective": "Explica complejidad básica y prueba casos límite.",
    "primary": "https://www.theodinproject.com/paths/full-stack-javascript/courses/javascript",
    "resources": []
  },
  {
    "week": 12,
    "phase": "fase1",
    "title": "Certificación JavaScript I",
    "activity": "Revisa la certificación vigente; realiza ejercicios y comienza los proyectos requeridos.",
    "project": "Proyectos de certificación en progreso.",
    "objective": "Puedes resolver problemas sin copiar soluciones.",
    "primary": "https://www.freecodecamp.org/news/freecodecamps-new-javascript-certification-is-now-live",
    "resources": [
      {
        "label": "freeCodeCamp: plataforma",
        "url": "https://www.freecodecamp.org/learn/"
      }
    ]
  },
  {
    "week": 13,
    "phase": "fase1",
    "title": "React I",
    "activity": "Repasa accesibilidad y CSS avanzado; estudia JSX, componentes y props; CV Application.",
    "project": "Aplicación CV.",
    "objective": "Componentes reutilizables y datos mediante props.",
    "primary": "https://www.theodinproject.com/paths/full-stack-javascript/courses/advanced-html-and-css",
    "resources": [
      {
        "label": "Odin React",
        "url": "https://www.theodinproject.com/paths/full-stack-javascript/courses/react"
      }
    ]
  },
  {
    "week": 14,
    "phase": "fase1",
    "title": "React II",
    "activity": "Estudia estado, eventos y efectos; completa Memory Card.",
    "project": "Juego de memoria.",
    "objective": "Explica estado y ciclo de renderizado.",
    "primary": "https://www.theodinproject.com/paths/full-stack-javascript/courses/react",
    "resources": []
  },
  {
    "week": 15,
    "phase": "fase1",
    "title": "React III",
    "activity": "Practica routing, fetch y testing; completa Shopping Cart.",
    "project": "Tienda de demostración.",
    "objective": "Rutas funcionales y tests de interacción.",
    "primary": "https://www.theodinproject.com/paths/full-stack-javascript/courses/react",
    "resources": []
  },
  {
    "week": 16,
    "phase": "fase1",
    "title": "Certificación JavaScript II",
    "activity": "Termina los proyectos exigidos y presenta el examen cuando estés preparada; repasa React.",
    "project": "Certificación si apruebas; si no, plan de repaso.",
    "objective": "Cumple los requisitos oficiales, sin fecha obligatoria.",
    "primary": "https://www.freecodecamp.org/news/freecodecamps-new-javascript-certification-is-now-live",
    "resources": [
      {
        "label": "freeCodeCamp: plataforma",
        "url": "https://www.freecodecamp.org/learn/"
      }
    ]
  },
  {
    "week": 17,
    "phase": "fase1",
    "title": "SQL y Node.js",
    "activity": "Practica SQL, relaciones y consultas; configura servidor Express y PostgreSQL.",
    "project": "Servidor con base de datos.",
    "objective": "Consulta, inserta y actualiza registros.",
    "primary": "https://www.theodinproject.com/paths/full-stack-javascript/courses/databases",
    "resources": [
      {
        "label": "Odin NodeJS",
        "url": "https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs"
      }
    ]
  },
  {
    "week": 18,
    "phase": "fase1",
    "title": "API REST",
    "activity": "Diseña rutas, CRUD, validación y manejo de errores para la idea que elegiste.",
    "project": "API REST de tu proyecto.",
    "objective": "Prueba respuestas correctas y códigos de error.",
    "primary": "https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs",
    "resources": []
  },
  {
    "week": 19,
    "phase": "fase1",
    "title": "Autenticación y testing",
    "activity": "Practica autenticación, autorización, variables de entorno y pruebas.",
    "project": "Backend con usuarios y permisos.",
    "objective": "Usuario no autorizado no puede modificar registros.",
    "primary": "https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs",
    "resources": []
  },
  {
    "week": 20,
    "phase": "fase1",
    "title": "Proyecto full stack",
    "activity": "Integra frontend, API, base de datos, autenticación y pruebas de tu aplicación elegida; documenta cómo ejecutarla.",
    "project": "Tu aplicación Full Stack y README.",
    "objective": "Demuestra CRUD, permisos, tests y ejecución local.",
    "primary": "https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs",
    "resources": [
      {
        "label": "Odin React",
        "url": "https://www.theodinproject.com/paths/full-stack-javascript/courses/react"
      },
      {
        "label": "GitHub Actions",
        "url": "https://docs.github.com/en/actions/get-started/quickstart"
      }
    ]
  },
  {
    "week": 21,
    "phase": "fase1",
    "title": "CI/CD y despliegue",
    "activity": "Estudia Part 11: integración continua, workflows, pruebas, despliegue y rollback; adapta el pipeline a tu aplicación.",
    "project": "Pipeline con pruebas y despliegue de una demo.",
    "objective": "Explica cuándo falla el pipeline y cómo volver a una versión estable.",
    "primary": "https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-continuous-integration",
    "resources": [
      {
        "label": "GitHub Actions",
        "url": "https://docs.github.com/en/actions/get-started/quickstart"
      }
    ]
  },
  {
    "week": 22,
    "phase": "fase22",
    "title": "Blockchain I",
    "activity": "Lee las secciones de cuentas, transacciones y consenso en Ethereum; explora Introduction to Blockchain en Alchemy.",
    "project": "Notas y transacciones de prueba.",
    "objective": "Explica firma, clave pública y gas sin revelar secretos.",
    "primary": "https://ethereum.org/developers/docs/",
    "resources": [
      {
        "label": "Alchemy: Introduction to Blockchain",
        "url": "https://www.alchemy.com/university"
      }
    ]
  },
  {
    "week": 23,
    "phase": "fase22",
    "title": "Blockchain II",
    "activity": "Estudia gas, EVM, redes L1/L2 y oráculos; realiza los ejercicios introductorios del Learning Lab.",
    "project": "Diagrama de arquitectura y ejercicios del Learning Lab.",
    "objective": "Distingue red local, testnet y mainnet.",
    "primary": "https://ethereum.org/developers/docs/",
    "resources": [
      {
        "label": "Speedrun Ethereum: Learning Lab",
        "url": "https://speedrunethereum.com/"
      }
    ]
  },
  {
    "week": 24,
    "phase": "fase22",
    "title": "Solidity I",
    "activity": "Estudia Solidity Introduction y Reference Types; escribe un contrato de almacenamiento con variables, funciones, arrays y mappings.",
    "project": "Contrato Simple Storage.",
    "objective": "Compila y prueba lectura y escritura.",
    "primary": "https://www.alchemy.com/university/courses/solidity",
    "resources": [
      {
        "label": "Referencia de Solidity",
        "url": "https://docs.soliditylang.org/en/latest/"
      }
    ]
  },
  {
    "week": 25,
    "phase": "fase22",
    "title": "Solidity II",
    "activity": "Estudia Address Interactions y Applied Solidity; practica llamadas, interfaces, herencia y permisos.",
    "project": "Storage Factory.",
    "objective": "Explica quién puede modificar el estado.",
    "primary": "https://www.alchemy.com/university/courses/solidity",
    "resources": [
      {
        "label": "Herencia, interfaces y contratos",
        "url": "https://docs.soliditylang.org/en/latest/"
      }
    ]
  },
  {
    "week": 26,
    "phase": "fase22",
    "title": "Solidity III",
    "activity": "Completa un ejercicio de escrow o votación del curso; añade una consulta de precio simulada a un contrato de práctica.",
    "project": "Contrato Fund Me.",
    "objective": "Prueba restricciones y fallos de entrada.",
    "primary": "https://www.alchemy.com/university/courses/solidity",
    "resources": [
      {
        "label": "Chainlink Data Feeds",
        "url": "https://docs.chain.link/data-feeds"
      }
    ]
  },
  {
    "week": 27,
    "phase": "fase22",
    "title": "Foundry I",
    "activity": "Sigue las guías de instalación y primer proyecto de Foundry; practica Forge, Cast y Anvil.",
    "project": "Repositorio Foundry.",
    "objective": "Ejecuta build y test desde terminal.",
    "primary": "https://www.getfoundry.sh/guides",
    "resources": [
      {
        "label": "Referencia de Solidity",
        "url": "https://docs.soliditylang.org/en/latest/"
      }
    ]
  },
  {
    "week": 28,
    "phase": "fase22",
    "title": "Foundry II",
    "activity": "Sigue las guías de testing de Foundry; escribe pruebas unitarias, mocks y pruebas de permisos.",
    "project": "Suite de pruebas.",
    "objective": "Incluye escenarios positivos y negativos.",
    "primary": "https://www.getfoundry.sh/guides",
    "resources": [
      {
        "label": "Referencia de Solidity",
        "url": "https://docs.soliditylang.org/en/latest/"
      }
    ]
  },
  {
    "week": 29,
    "phase": "fase22",
    "title": "Foundry III",
    "activity": "Practica scripts, despliegue local y depuración con Foundry; completa un contrato con pruebas.",
    "project": "Contrato documentado.",
    "objective": "Otra persona puede reproducirlo sin claves privadas.",
    "primary": "https://www.getfoundry.sh/guides",
    "resources": [
      {
        "label": "Speedrun Ethereum: retos de práctica",
        "url": "https://speedrunethereum.com/"
      }
    ]
  },
  {
    "week": 30,
    "phase": "fase22",
    "title": "Chainlink",
    "activity": "Sigue Getting Started de Data Feeds; integra un feed simulado y explora los servicios VRF, Automation y CCIP.",
    "project": "Integración de un oráculo en entorno de prueba.",
    "objective": "Explica datos obsoletos y límites de confianza.",
    "primary": "https://docs.chain.link/data-feeds",
    "resources": [
      {
        "label": "Chainlink: VRF, Automation y CCIP",
        "url": "https://docs.chain.link/"
      }
    ]
  },
  {
    "week": 31,
    "phase": "fase22",
    "title": "Web3 frontend I",
    "activity": "Empieza el reto Tokenization de Speedrun Ethereum; explora la interfaz, hooks, wallet y contrato de Scaffold-ETH.",
    "project": "Interfaz conectada.",
    "objective": "Maneja desconexión y red equivocada.",
    "primary": "https://speedrunethereum.com/",
    "resources": [
      {
        "label": "Alchemy: Ethereum Bootcamp",
        "url": "https://www.alchemy.com/university"
      }
    ]
  },
  {
    "week": 32,
    "phase": "fase22",
    "title": "Web3 frontend II",
    "activity": "Continúa Tokenization y explora Token Vendor en una red de prueba; practica lectura, escritura y estados de transacciones.",
    "project": "dApp funcional.",
    "objective": "Maneja rechazo, espera y error de transacción.",
    "primary": "https://speedrunethereum.com/",
    "resources": [
      {
        "label": "Ethereum: APIs y aplicaciones",
        "url": "https://ethereum.org/developers/docs/"
      }
    ]
  },
  {
    "week": 33,
    "phase": "fase22",
    "title": "Proyecto dApp",
    "activity": "Elige una idea nueva o amplía tu proyecto Full Stack; adapta los ejemplos de Speedrun e integra interfaz y contratos.",
    "project": "Tu dApp con pruebas y README.",
    "objective": "Demuestra un flujo completo, permisos y manejo de errores.",
    "primary": "https://speedrunethereum.com/",
    "resources": [
      {
        "label": "Foundry: pruebas y despliegue",
        "url": "https://www.getfoundry.sh/guides"
      }
    ]
  },
  {
    "week": 34,
    "phase": "fase34",
    "title": "Tokens ERC20 y ERC721",
    "activity": "Lee Tokens y Access Control de OpenZeppelin; practica ERC20 y ERC721 con pruebas.",
    "project": "Token y NFT educativos.",
    "objective": "Prueba permisos y transferencias simuladas.",
    "primary": "https://docs.openzeppelin.com/contracts/5.x/",
    "resources": [
      {
        "label": "Speedrun: Tokenization y Token Vendor",
        "url": "https://speedrunethereum.com/"
      }
    ]
  },
  {
    "week": 35,
    "phase": "fase34",
    "title": "ERC1155",
    "activity": "Estudia ERC1155, tipos de token y transferencias por lotes en OpenZeppelin; implementa un ejemplo.",
    "project": "Contrato ERC1155.",
    "objective": "Prueba balances y autorización.",
    "primary": "https://docs.openzeppelin.com/contracts/5.x/",
    "resources": [
      {
        "label": "Speedrun: práctica con tokens",
        "url": "https://speedrunethereum.com/"
      }
    ]
  },
  {
    "week": 36,
    "phase": "fase34",
    "title": "DeFi I",
    "activity": "Estudia los fundamentos de DeFi, tokens y precios; practica Token Vendor y los mecanismos de intercambio en local.",
    "project": "Protocolo simulado inicial.",
    "objective": "Explica supuestos y riesgos sin dinero real.",
    "primary": "https://speedrunethereum.com/",
    "resources": [
      {
        "label": "OpenZeppelin: tokens",
        "url": "https://docs.openzeppelin.com/contracts/5.x/"
      }
    ]
  },
  {
    "week": 37,
    "phase": "fase34",
    "title": "DeFi II",
    "activity": "Estudia colateral, riesgos y propiedades de protocolos; practica pruebas de límites e invariantes con Foundry.",
    "project": "Suite de invariants.",
    "objective": "Demuestra al menos una propiedad y casos extremos.",
    "primary": "https://speedrunethereum.com/",
    "resources": [
      {
        "label": "Foundry: fuzz e invariants",
        "url": "https://www.getfoundry.sh/guides"
      }
    ]
  },
  {
    "week": 38,
    "phase": "fase34",
    "title": "DeFi III · Liquidez y AMM",
    "activity": "Completa Build a DEX en un entorno local; explora reservas, precios, comisiones y participación de proveedores de liquidez.",
    "project": "DEX de práctica con pruebas.",
    "objective": "Explica el efecto de un swap sobre reservas y precio.",
    "primary": "https://speedrunethereum.com/",
    "resources": []
  },
  {
    "week": 39,
    "phase": "fase34",
    "title": "DeFi IV · Préstamos y stablecoins",
    "activity": "Completa los retos Over-Collateralized Lending y Stablecoins; compara colateral, liquidación y estabilidad de precio usando activos de prueba.",
    "project": "Simulación de préstamo y stablecoin con tests.",
    "objective": "Comprueba escenarios de caída del colateral y explica las limitaciones del modelo.",
    "primary": "https://speedrunethereum.com/",
    "resources": []
  },
  {
    "week": 40,
    "phase": "fase34",
    "title": "Gobernanza y upgrades",
    "activity": "Sigue la guía de gobernanza de OpenZeppelin; construye un ejemplo de votación y prueba una actualización de contrato.",
    "project": "DAO y ejemplo de upgrade.",
    "objective": "Comprueba permisos y conservación del estado.",
    "primary": "https://docs.openzeppelin.com/contracts/5.x/governance",
    "resources": [
      {
        "label": "OpenZeppelin: upgrades",
        "url": "https://docs.openzeppelin.com/upgrades-plugins/"
      }
    ]
  },
  {
    "week": 41,
    "phase": "fase34",
    "title": "Account abstraction",
    "activity": "Estudia Smart Accounts y EntryPoint en ERC-4337; utiliza AA Fundamentals de Alchemy como curso complementario.",
    "project": "Demostración educativa.",
    "objective": "Explica quién autoriza la operación y qué riesgos introduce.",
    "primary": "https://docs.erc4337.io/",
    "resources": [
      {
        "label": "Alchemy: AA Fundamentals",
        "url": "https://www.alchemy.com/university"
      }
    ]
  },
  {
    "week": 42,
    "phase": "fase34",
    "title": "Seguridad I",
    "activity": "Lee Development Guidelines y Secure Development Workflow de Trail of Bits; revisa un contrato educativo propio.",
    "project": "Informe de auditoría I.",
    "objective": "Incluye impacto, evidencia reproducible y corrección.",
    "primary": "https://secure-contracts.com/",
    "resources": [
      {
        "label": "Solidity: consideraciones de seguridad",
        "url": "https://docs.soliditylang.org/en/latest/"
      }
    ]
  },
  {
    "week": 43,
    "phase": "fase34",
    "title": "Seguridad II",
    "activity": "Explora las herramientas de análisis de Building Secure Contracts; revisa un segundo contrato de práctica y documenta correcciones.",
    "project": "Informe II y tests.",
    "objective": "Presenta evidencia reproducible en un entorno de práctica y verifica las correcciones.",
    "primary": "https://secure-contracts.com/",
    "resources": [
      {
        "label": "Foundry: pruebas y depuración",
        "url": "https://www.getfoundry.sh/guides"
      }
    ]
  },
  {
    "week": 44,
    "phase": "fase34",
    "title": "Análisis estático · Slither",
    "activity": "Instala Slither y analiza un contrato propio de laboratorio; clasifica resultados y corrige problemas reproducibles.",
    "project": "Informe de análisis estático y cambios de código.",
    "objective": "Distingue hallazgos reales de falsos positivos.",
    "primary": "https://github.com/crytic/slither",
    "resources": [
      {
        "label": "Trail of Bits",
        "url": "https://secure-contracts.com/"
      }
    ]
  },
  {
    "week": 45,
    "phase": "fase34",
    "title": "Análisis dinámico · Echidna",
    "activity": "Define propiedades e invariantes; ejecuta fuzzing sobre contratos de práctica y revisa contraejemplos.",
    "project": "Suite de propiedades y reporte de pruebas.",
    "objective": "Explica qué propiedades cubren las pruebas y cuáles quedan abiertas.",
    "primary": "https://secure-contracts.com/program-analysis/echidna/index.html",
    "resources": [
      {
        "label": "Trail of Bits",
        "url": "https://secure-contracts.com/"
      }
    ]
  },
  {
    "week": 46,
    "phase": "fase34",
    "title": "Assembly y Yul",
    "activity": "Estudia sintaxis Yul, funciones, memoria y almacenamiento; compara una función Solidity con su versión inline assembly.",
    "project": "Comparación de dos implementaciones.",
    "objective": "Mide gas y explica límites; amplía si hace falta.",
    "primary": "https://docs.soliditylang.org/en/latest/yul.html",
    "resources": [
      {
        "label": "Solidity: SMTChecker",
        "url": "https://docs.soliditylang.org/en/latest/smtchecker.html"
      },
      {
        "label": "Trail of Bits: Learn EVM",
        "url": "https://secure-contracts.com/"
      }
    ]
  },
  {
    "week": 47,
    "phase": "fase34",
    "title": "Optimización de gas",
    "activity": "Estudia almacenamiento, memoria, empaquetado y costos de operaciones; mide antes y después de optimizar un contrato de práctica.",
    "project": "Comparación de consumo de gas con pruebas.",
    "objective": "Justifica mejoras sin sacrificar corrección ni legibilidad.",
    "primary": "https://rareskills.io/post/gas-optimization",
    "resources": [
      {
        "label": "Yul",
        "url": "https://docs.soliditylang.org/en/latest/yul.html"
      }
    ]
  },
  {
    "week": 48,
    "phase": "fase34",
    "title": "EVM y verificación formal",
    "activity": "Explora opcodes, memoria y almacenamiento; escribe propiedades con assert y usa SMTChecker en ejemplos pequeños.",
    "project": "Ejemplos de Yul y reporte de propiedades verificadas.",
    "objective": "Distingue pruebas, contraejemplos y resultados no concluyentes.",
    "primary": "https://docs.soliditylang.org/en/latest/smtchecker.html",
    "resources": [
      {
        "label": "Yul",
        "url": "https://docs.soliditylang.org/en/latest/yul.html"
      },
      {
        "label": "Trail of Bits",
        "url": "https://secure-contracts.com/"
      }
    ]
  },
  {
    "week": 49,
    "phase": "fase34",
    "title": "Layer 2 y rollups",
    "activity": "Compara rollups optimistas y de conocimiento cero, disponibilidad de datos, finalización y puentes; explora la arquitectura Starknet.",
    "project": "Diagrama comparativo de redes y recorrido de una transacción.",
    "objective": "Explica los compromisos de escalabilidad y seguridad de cada enfoque.",
    "primary": "https://ethereum.org/developers/docs/scaling/",
    "resources": [
      {
        "label": "Starknet Academy",
        "url": "https://academy.starknet.org/"
      }
    ]
  },
  {
    "week": 50,
    "phase": "fase34",
    "title": "Cairo · Programación",
    "activity": "Sigue los cursos de Cairo de Starknet Academy: tipos, funciones, control de flujo, estructuras y pruebas.",
    "project": "Programa en Cairo con tests.",
    "objective": "Explica el modelo de tipos y ejecuta las pruebas.",
    "primary": "https://academy.starknet.org/",
    "resources": [
      {
        "label": "Ethereum scaling",
        "url": "https://ethereum.org/developers/docs/scaling/"
      }
    ]
  },
  {
    "week": 51,
    "phase": "fase34",
    "title": "Starknet · Contratos y despliegue",
    "activity": "Continúa con formación de contratos Starknet: almacenamiento, interfaces, eventos, permisos y despliegue en red de prueba.",
    "project": "Contrato Starknet de una idea propia con pruebas.",
    "objective": "Explica diferencias entre el contrato Cairo y su equivalente Solidity.",
    "primary": "https://academy.starknet.org/",
    "resources": [
      {
        "label": "Ethereum scaling",
        "url": "https://ethereum.org/developers/docs/scaling/"
      }
    ]
  },
  {
    "week": 52,
    "phase": "fase52",
    "title": "Capstone: alcance",
    "activity": "Elige tu proyecto final: continúa una idea anterior o empieza otra. Define problema, usuarios, alcance, arquitectura y requisitos.",
    "project": "Plan y backlog de tu proyecto.",
    "objective": "Define una primera versión realizable con datos de prueba.",
    "primary": "https://skills.github.com/",
    "resources": []
  },
  {
    "week": 53,
    "phase": "fase52",
    "title": "Capstone: contratos",
    "activity": "Implementa los contratos de tu proyecto elegido y escribe pruebas desde el inicio.",
    "project": "Contratos funcionales.",
    "objective": "Prueba operaciones autorizadas y rechazos.",
    "primary": "https://www.getfoundry.sh/guides",
    "resources": [
      {
        "label": "OpenZeppelin Contracts",
        "url": "https://docs.openzeppelin.com/contracts/5.x/"
      }
    ]
  },
  {
    "week": 54,
    "phase": "fase52",
    "title": "Capstone: interfaz",
    "activity": "Integra la interfaz, wallet de prueba y funcionalidades de tu proyecto; usa los retos como referencia.",
    "project": "Versión integrada.",
    "objective": "Demuestra el flujo completo de usuario.",
    "primary": "https://speedrunethereum.com/",
    "resources": [
      {
        "label": "Ethereum: desarrollo de aplicaciones",
        "url": "https://ethereum.org/developers/docs/"
      }
    ]
  },
  {
    "week": 55,
    "phase": "fase52",
    "title": "Capstone: seguridad",
    "activity": "Aplica una revisión de seguridad a tu proyecto; corrige defectos y documenta pruebas.",
    "project": "Informe y suite de tests.",
    "objective": "Documenta riesgos pendientes y limitaciones.",
    "primary": "https://secure-contracts.com/",
    "resources": [
      {
        "label": "Foundry: pruebas",
        "url": "https://www.getfoundry.sh/guides"
      }
    ]
  },
  {
    "week": 56,
    "phase": "fase52",
    "title": "Capstone: documentación",
    "activity": "Automatiza pruebas, limpia repositorio y graba demo breve; solicita feedback técnico.",
    "project": "README, demo y CI.",
    "objective": "Un tercero puede ejecutar el proyecto.",
    "primary": "https://docs.github.com/en/actions/get-started/quickstart",
    "resources": [
      {
        "label": "GitHub Skills",
        "url": "https://skills.github.com/"
      }
    ]
  },
  {
    "week": 57,
    "phase": "fase52",
    "title": "Portafolio y empleo",
    "activity": "Selecciona mejores proyectos, actualiza CV y perfil GitHub; practica explicar decisiones y entrevistas.",
    "project": "Portafolio y plan de búsqueda.",
    "objective": "Presenta tus contribuciones y explica tus decisiones técnicas.",
    "primary": "https://www.theodinproject.com/paths/full-stack-javascript",
    "resources": [
      {
        "label": "GitHub Skills",
        "url": "https://skills.github.com/"
      }
    ]
  }
];
