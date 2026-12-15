export const formativoUrl = 'https://formativo.nitoapp.online/';

export const resources = [
  {
    path: '/gestion-de-cuotas/',
    title: 'Gestión de cuotas para clubes deportivos',
    description: 'Cómo organizar vencimientos, registrar cobros y hacer seguimiento de las cuotas en un club deportivo con Nito Socios.',
    heading: 'Cómo gestionar las cuotas de un club deportivo',
    intro: 'Reuní el padrón, los pagos y la caja para saber qué cobraste y qué queda pendiente en cada período.',
    sections: [
      ['1. Definí a quién le corresponde cada cuota', 'Separá la cuota base de los adicionales por actividad. Revisá las categorías y descuentos familiares antes de registrar los importes.'],
      ['2. Registrá el pago cuando lo recibís', 'Identificá al socio y el período que está pagando. Registrá también las transferencias y los pagos en efectivo para que la lista de pendientes coincida con la caja.'],
      ['3. Elegí cómo enviar el recordatorio', 'Nito prepara el mensaje de WhatsApp para que lo revises y lo envíes. En Club Pro podés configurar avisos automáticos por email, simular los destinatarios y evitar envíos por cuotas que ya figuran pagadas.'],
      ['4. Acercá el pago al socio', 'Con Club Pro, el socio puede pagar desde su portal con Mercado Pago. El plan también permite configurar débito automático recurrente.'],
    ],
  },
  {
    path: '/importar-padron-de-socios/',
    title: 'Cómo importar un padrón de socios desde Excel',
    description: 'Prepará el Excel o CSV de tu club, detectá duplicados y revisá los datos antes de importar el padrón a Nito Socios.',
    heading: 'Cómo pasar el padrón de socios de Excel a Nito',
    intro: 'Si tu club ya tiene una planilla de socios o alumnos, podés usarla como punto de partida y revisar los datos antes de importarlos.',
    sections: [
      ['1. Prepará una fila por persona', 'Usá columnas separadas para el nombre, el apellido, el documento y el teléfono. Mantené los documentos como texto si necesitás preservar ceros al principio.'],
      ['2. Revisá duplicados y contactos compartidos', 'Si encontrás dos filas con el mismo documento, verificá si corresponden a una sola persona. Un teléfono compartido por una familia puede corresponder a varios socios.'],
      ['3. Probá primero con un grupo chico', 'Guardá una copia de la planilla original. Importá unos pocos registros y comprobá que los campos queden en el lugar correcto antes de cargar el padrón completo.'],
      ['4. Revisá el resultado con el club', 'Compará la cantidad de registros y revisá una muestra de fichas. Si necesitás ayuda con el traspaso, pedí acompañamiento al equipo de Nito.'],
    ],
  },
  {
    path: '/formativo/',
    title: 'Formativo by Nito para profes y familias',
    description: 'Formativo by Nito comparte prácticas para profes y familias que acompañan a chicos y chicas en el deporte.',
    heading: 'Formativo by Nito',
    intro: 'Buenas prácticas para profes, familias y clubes que quieren acompañar a chicos y chicas mientras aprenden y disfrutan del deporte.',
    sections: [
      ['Cada día, un mejor profe', 'Ideas que podés probar en el próximo entrenamiento. Por ejemplo, si un chico deja de pedir la pelota después de errar un pase, acercate y señalale dónde puede volver a ofrecerse.'],
      ['Acompañar también es crecer', 'Recursos para situaciones que se viven en la tribuna y en casa. Después de un partido, podés empezar por «¿Cómo la pasaste hoy?» y darle tiempo para responder.'],
      ['Formativo en los clubes', 'Desde Nito estamos explorando cómo acercar estas prácticas a los equipos de profes y a las familias de cada club.'],
    ],
  },
] as const;
