import { defineGuide } from '../../lib/page-types';
import { eur, C, CV, day } from './_f';

/* Cuándo ingresan la beca: convocatoria 2026-2027 (BDNS 894743) arts. 51.8 y 51.10 (datos y cuantías fijas antes del 4/12/2026),
   52.1-52.2 (órdenes parciales y sucesivas de concesión), 52.5-52.6 (variable: resolución definitiva en seis meses desde que el
   Ministerio tiene los datos), 53 (pago por el Tesoro o la comunidad con convenio, cuenta a nombre del becario), 65 (convenios).
   La convocatoria no fija ningún día de ingreso: no se anuncian fechas que no estén en el texto (relu le 2026-12-17). */

export default defineGuide({
  id: 'ingreso', group: 'tramite', order: 15,
  tool: 'calendario',
  related: ['calendario', 'variable', 'cuantias', 'denegada'],
  sources: ['convocatoria', 'extracto', 'rd179', 'sede'],
  es: {
    slug: 'cuando-ingresan-la-beca',
    nav: 'Cuándo ingresan la beca', card: 'Los dos ingresos de la beca 2026-2027, qué fecha fija la convocatoria y cómo saber si ya te han pagado',
    title: 'Beca MEC 2026-2027: cuándo ingresan la fija y la variable',
    description: 'Cuándo ingresan la beca MEC 2026-2027: la parte fija tras cada orden de concesión, la variable en otro pago, la fecha del 4 de diciembre y qué mirar en la sede.',
    h1: 'Cuándo ingresan la beca MEC 2026-2027',
    intro: 'La fecha de hoy ya está puesta: la calculadora marca en qué fase está la beca 2026-2027 y qué pago puede llegar ahora.',
    resume: `La beca general 2026-2027 se ingresa en dos veces y ningún texto oficial fija el día. Primero llegan las cuantías fijas (la de renta, ${eur(C.renta, 'es')}, la de residencia, ${eur(C.residencia, 'es')}, la básica y la de excelencia) y, en su caso, la variable mínima de ${eur(C.variableMin, 'es')}: el Ministerio las concede por órdenes parciales a medida que las universidades y las comunidades le envían los expedientes revisados, y las paga por transferencia a la cuenta a tu nombre que pusiste en la solicitud. Esos datos tenían que llegar al Ministerio antes del ${day(CV.ccaaComunicanFijas, 'es')}, así que la mayoría de los becarios cobra la parte fija en las semanas siguientes. Después llega el resto de la cuantía variable, en otro ingreso: la resolución definitiva tiene un plazo de seis meses desde que el Ministerio reúne todos los datos, de modo que se cobra en 2027. Si tu comunidad tiene convenio con el Ministerio, paga ella.`,
    faqs: [
      { open: true, q: '¿Por qué no me han ingresado la beca si ya me la concedieron?', a: 'Porque la concesión y el ingreso son pasos distintos. Tras la orden de concesión, el Ministerio prepara los ficheros de pago y ordena la provisión de fondos al Tesoro o a tu comunidad, y es el banco quien abona la transferencia. Si pasan varias semanas sin ingreso, comprueba en «Mis expedientes» que la cuenta está a tu nombre y es correcta.' },
      { q: '¿En qué cuenta ingresan la beca MEC?', a: 'En la cuenta corriente o libreta que diste en la solicitud. El artículo 53 de la convocatoria exige que esté abierta a nombre del becario; si eres menor de edad, también a nombre de quien te representa legalmente. Una cuenta solo de tus padres no vale: el pago se hace siempre por transferencia a esa cuenta.' },
      { q: '¿Quién me paga la beca si mi comunidad tiene convenio?', a: 'La propia comunidad. El artículo 65 de la convocatoria permite que las comunidades con convenio tramiten, adjudiquen y paguen la beca con fondos que les transfiere el Ministerio. En ese caso el ingreso lo ordena la consejería de educación y las fechas dependen de ella; la cuantía es la misma que en el resto de España.' },
      { q: '¿Cuándo se cobrará la beca del curso 2027-2028?', a: `En el curso 2027-2028, después de su propia convocatoria, que aún no está publicada. Si se repite el esquema de 2026-2027, la parte fija se ingresará tras revisar los expedientes en otoño de 2027 y la variable en 2028. La convocatoria de 2026-2027 fijó el envío de datos antes del ${day(CV.ccaaComunicanFijas, 'es')}; la nueva fijará su propia fecha.` },
    ],
    body: (h) => `<h2>Las fechas que sí fija la convocatoria</h2>
<p>El ${h.src('convocatoria', 'texto completo de la convocatoria 2026-2027')} no da ningún día de pago. Sí fija las fechas de las que depende el ingreso, y la tabla las reúne. Ninguna otra fecha de ingreso es oficial: si lees un día concreto, viene de cursos anteriores o de una estimación.</p>
${h.table(['Paso', 'Fecha oficial', 'Artículo'], [
  ['Fin del plazo de solicitud', h.day(CV.plazoFin), '48'],
  ['Revisión de datos personales y familiares', `antes del ${h.day(CV.datosPersonalesHasta)}`, '51, apartado 4'],
  ['Notas y cuantías fijas enviadas al Ministerio', `antes del ${h.day(CV.ccaaComunicanFijas)}`, '51 (apartados 8 y 10)'],
  ['Concesión y pago de las cuantías fijas', 'órdenes parciales y sucesivas, sin fecha', '52, apartado 2, y 53'],
  ['Concesión y pago de la cuantía variable', `${CV.resolucionVariableMeses} meses desde que el Ministerio tiene todos los datos`, '52, apartado 6, y 53'],
], 'Beca general 2026-2027: los pasos que llevan al ingreso', ['l', 'l', 'l'])}
<h2>Los dos ingresos de la beca</h2>
<h3>Primer ingreso: la parte fija</h3>
<p>Cuando la universidad o la comunidad termina de revisar tu expediente, lo envía al Ministerio, que concede la beca por tandas. Cada tanda es una orden de concesión, y la credencial te llega a «Mis notificaciones» con las cuantías concedidas: ${h.a('cuantias', 'la de renta, la de residencia, la básica o la de excelencia')}, más, en su caso, la variable mínima de ${h.eur(C.variableMin)}. El pago sigue a cada orden. Por eso dos compañeros de la misma clase pueden cobrar con semanas de diferencia: depende de cuándo se cerró cada expediente, no del orden de solicitud. La matrícula gratuita no se ingresa: la universidad no te la cobra y el Ministerio se la compensa a ella.</p>
<h3>Segundo ingreso: el resto de la cuantía variable</h3>
<p>La ${h.a('variable', 'cuantía variable')} se reparte con el dinero que sobra cuando se conoce el coste de todas las partes fijas. El Ministerio necesita los datos de todas las comunidades y universidades, que debían llegar antes del ${h.day(CV.ccaaComunicanFijas)}; desde que los tiene, la resolución definitiva tiene un plazo de ${CV.resolucionVariableMeses} meses (artículo 52.6). Por eso el segundo ingreso llega en 2027, en un pago aparte. El artículo 52.5 reparte ese dinero entre los becarios con derecho a la variable, salvo quienes ya hayan percibido la variable mínima.</p>
<h3>Beca 2027-2028: el ingreso del próximo curso</h3>
<p>Para quien empiece o siga estudiando en septiembre de 2027, la beca es la 2027-2028 y su calendario aún no existe: dependerá del real decreto de umbrales y de la convocatoria que se publiquen en el BOE en 2027. En 2026-2027, el ${h.src('rd179', 'real decreto')} salió el 12 de marzo y el ${h.src('extracto', 'extracto de la convocatoria')} el 25 de marzo. Hasta que salga la nueva, cualquier fecha de ingreso para 2027-2028 es una suposición.</p>
<h2>Cómo saber si ya te han ingresado la beca</h2>
<ol>
<li>Entra en la ${h.src('sede', 'sede electrónica del Ministerio')}, en «Mis expedientes»: allí ves el estado de la solicitud y las cuantías concedidas.</li>
<li>Abre «Mis notificaciones»: la credencial de becario dice qué cuantías tienes y cómo se hacen efectivas.</li>
<li>Comprueba la cuenta: el ingreso llega como transferencia del Tesoro Público o de tu comunidad.</li>
<li>Si la credencial está y el dinero no llega, pregunta en la oficina de becas de tu universidad o de tu consejería con tu DNI o NIE.</li>
</ol>
<p>Si en lugar de la credencial te llega una propuesta de denegación, tienes diez días para responder: cuenta el plazo en ${h.a('denegada', 'beca denegada')}. Las fases anteriores y la solicitud tardía están en el ${h.a('calendario', 'calendario de la beca')}.</p>`,
  },

  en: {
    slug: 'when-is-the-beca-paid',
    nav: 'When the grant is paid', card: 'The two payments of the 2026-2027 grant, the one date the call sets and how to check whether you have been paid',
    title: 'Beca MEC payment dates 2026-2027: fixed and variable parts',
    description: 'When the beca MEC 2026-2027 is paid: fixed amounts after each award order, the variable amount in a later payment, the 4 December date and what to check online.',
    h1: 'When is the beca MEC paid in 2026-2027',
    intro: 'Today\'s date is already set: the calculator shows which stage the 2026-2027 grant has reached and which payment may arrive now.',
    resume: `Spain's 2026-2027 general grant is paid in two instalments, and no official text sets the day. First come the fixed amounts (the income-linked ${eur(C.renta, 'en')}, the residence ${eur(C.residencia, 'en')}, the basic grant and the excellence award) plus, where due, the minimum variable amount of ${eur(C.variableMin, 'en')}: the Ministry awards them in partial orders as universities and regions send in the checked files, and pays them by transfer to the account in your name given on the application. Those files had to reach the Ministry before ${day(CV.ccaaComunicanFijas, 'en')}, so most grant holders receive the fixed part in the following weeks. The rest of the variable amount comes later, in a separate payment: the final decision has six months from the moment the Ministry has all the data, so it is paid in 2027. If your region has an agreement with the Ministry, the region pays.`,
    faqs: [
      { open: true, q: 'Why has my grant not been paid if it was already awarded?', a: 'Because the award and the payment are separate steps. After the award order, the Ministry prepares the payment files and releases the funds to the Treasury or to your region, and the bank then credits the transfer. If several weeks pass with no payment, check in «Mis expedientes» that the account is correct and in your name.' },
      { q: 'Which account is the beca MEC paid into?', a: 'The current or savings account you gave in the application. Article 53 of the call requires it to be in the grant holder\'s name; if you are under 18, also in the name of your legal representative. An account held only by your parents is not accepted: payment is always a transfer to that account.' },
      { q: 'Who pays the grant if my region has an agreement?', a: 'The region itself. Article 65 of the call lets regions with an agreement process, award and pay the grant with funds transferred by the Ministry. The payment is then ordered by the regional education department and its timing depends on that department; the amount is the same as anywhere else in Spain.' },
      { q: 'When will the 2027-2028 grant be paid?', a: `During the 2027-2028 year, after its own call, which has not been published yet. If the 2026-2027 pattern is repeated, the fixed part will be paid once files are checked in autumn 2027 and the variable part in 2028. The 2026-2027 call required data by ${day(CV.ccaaComunicanFijas, 'en')}; the new one will set its own date.` },
    ],
    body: (h) => `<h2>The dates the call does set</h2>
<p>The ${h.src('convocatoria', 'full text of the 2026-2027 call')} gives no payment day. It does set the dates the payment depends on, gathered in the table. No other payment date is official: a specific day you read elsewhere comes from earlier years or from a guess.</p>
${h.table(['Step', 'Official date', 'Article'], [
  ['Application window closes', h.day(CV.plazoFin), '48'],
  ['Personal and family data checked', `before ${h.day(CV.datosPersonalesHasta)}`, '51.4'],
  ['Grades and fixed amounts sent to the Ministry', `before ${h.day(CV.ccaaComunicanFijas)}`, '51.8 and 51.10'],
  ['Fixed amounts awarded and paid', 'partial, successive orders, no date', '52.2 and 53'],
  ['Variable amount awarded and paid', `${CV.resolucionVariableMeses} months from the Ministry having all the data`, '52.6 and 53'],
], 'General grant 2026-2027: the steps leading to payment', ['l', 'l', 'l'])}
<h2>The two grant payments</h2>
<h3>First payment: the fixed part</h3>
<p>Once your university or region finishes checking your file, it sends it to the Ministry, which awards grants in batches. Each batch is an award order, and your award letter reaches «Mis notificaciones» with the amounts granted: ${h.a('cuantias', 'income-linked, residence, basic or excellence')}, plus, where due, the minimum variable amount of ${h.eur(C.variableMin)}. Payment follows each order. That is why two classmates can be paid weeks apart: it depends on when each file was closed, not on when they applied. Free tuition is not paid to you: the university does not charge it and the Ministry compensates the university.</p>
<h3>Second payment: the rest of the variable amount</h3>
<p>The ${h.a('variable', 'variable amount')} shares out the money left once the cost of every fixed part is known. The Ministry needs data from every region and university, due before ${h.day(CV.ccaaComunicanFijas)}; from the moment it has them, the final decision has ${CV.resolucionVariableMeses} months (article 52.6). So the second payment arrives in 2027, separately. Article 52.5 shares that money among holders entitled to the variable amount, except those already paid the minimum variable amount.</p>
<h3>The 2027-2028 grant: next year's payment</h3>
<p>For anyone starting or continuing in September 2027, the relevant grant is 2027-2028, and its calendar does not exist yet: it will depend on the thresholds decree and the call published in the Official Gazette in 2027. For 2026-2027, the ${h.src('rd179', 'royal decree')} came out on 12 March and the ${h.src('extracto', 'summary of the call')} on 25 March. Until the new call appears, any payment date for 2027-2028 is a guess.</p>
<h2>How to check whether the grant has been paid</h2>
<ol>
<li>Log in to the ${h.src('sede', 'Ministry\'s e-office')}, under «Mis expedientes»: it shows the status of your application and the amounts awarded.</li>
<li>Open «Mis notificaciones»: the award letter states your amounts and how they are paid.</li>
<li>Check your account: the payment arrives as a transfer from the Public Treasury or from your region.</li>
<li>If the award letter is there and the money is not, ask the grants office of your university or regional department, with your DNI or NIE.</li>
</ol>
<p>If you receive a proposed refusal instead, you have ten days to reply: count the deadline on the ${h.a('denegada', 'refused grant')} page. Earlier stages and late applications are on the ${h.a('calendario', 'grant calendar')}.</p>`,
  },
});
