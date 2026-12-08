/**
 * Páginas por tipo de accidente (El Paso). Cada una apunta a una búsqueda concreta
 * ("car accident lawyer El Paso", "abogado de accidentes de tráiler", etc.) y enlaza a las demás.
 * Solo datos generales de la ley de Texas y del despacho: nada de cifras de resultados ni promesas.
 */
import type { PracticeAreaContent } from './pageContent';

const OFFICE_EN = 'Our office is at 1331 Wyoming Ave in El Paso, and the first consultation is free.';
const OFFICE_ES = 'Nuestra oficina está en 1331 Wyoming Ave en El Paso y la primera consulta es gratis.';

const WHY_EN = [
  'Bilingual from the first call: English or Spanish, whatever you are comfortable with',
  'Local El Paso firm at 1331 Wyoming Ave, we know the roads, the courts and the insurers',
  'Free consultation to review your case and your options',
  'We talk to the insurance company for you, so you can focus on getting better',
  'A real team that knows your case by name, not a call center',
];
const WHY_ES = [
  'Bilingüe desde la primera llamada: en español o en inglés, como te sientas más cómodo',
  'Despacho local de El Paso en 1331 Wyoming Ave, conocemos las calles, las cortes y a las aseguradoras',
  'Consulta gratis para revisar tu caso y tus opciones',
  'Nosotros hablamos con la aseguradora por ti, para que tú te enfoques en recuperarte',
  'Un equipo real que conoce tu caso por nombre, no un call center',
];

export const carAccidentPage: PracticeAreaContent = {
  slug: 'car-accident-lawyer-el-paso',
  iconName: 'Car',
  serviceType: 'Car Accident Legal Service',
  seo: {
    en: {
      title: 'Car Accident Lawyer in El Paso, TX | Mario Yague Law',
      description: 'Hurt in a car crash in El Paso? Bilingual car accident lawyer Mario Yague "El Toro" deals with the insurance company for you. Free consultation: (915) 400-1099.',
    },
    es: {
      title: 'Abogado de Accidentes de Auto en El Paso, TX | Mario Yague Law',
      description: '¿Te chocaron en El Paso? Mario Yague "El Toro", abogado bilingüe de accidentes de auto, pelea con la aseguradora por ti. Consulta gratis: (915) 400-1099.',
    },
  },
  hero: {
    en: { title: 'El Paso Car Accident Lawyer', subtitle: 'Rear-end, T-bone, intersection or hit and run. You handle healing, El Toro handles the insurance company.' },
    es: { title: 'Abogado de Accidentes de Auto en El Paso', subtitle: 'Choque por alcance, de lado, en crucero o con fuga. Tú te recuperas, El Toro se encarga de la aseguradora.' },
  },
  overview: {
    en: `Texas is an at-fault state: the driver who caused the crash, and their insurance company, are responsible for your medical bills, lost wages, car damage and pain. The problem is that the adjuster works for the insurance company, not for you, and the first offer usually comes before you even know how badly you were hurt. Mario Yague Law represents people injured in car accidents across El Paso, from I-10 and Loop 375 to neighborhood streets, and handles the claim so you do not have to. ${OFFICE_EN}`,
    es: `Texas es un estado de culpa: el conductor que causó el choque y su aseguradora son responsables de tus gastos médicos, salarios perdidos, daños a tu carro y tu dolor. El problema es que el ajustador trabaja para la aseguradora, no para ti, y la primera oferta casi siempre llega antes de que sepas qué tan lastimado quedaste. Mario Yague Law representa a personas lesionadas en choques de auto en todo El Paso, desde la I-10 y el Loop 375 hasta las calles de tu colonia, y se encarga del reclamo para que tú no tengas que hacerlo. ${OFFICE_ES}`,
  },
  cases: {
    en: ['Rear-end collisions', 'T-bone and intersection crashes', 'Hit and run accidents', 'Uninsured or underinsured drivers', 'Drunk or distracted drivers', 'Highway crashes on I-10 and Loop 375', 'Head-on collisions', 'Parking lot accidents', 'Passenger injuries'],
    es: ['Choques por alcance', 'Choques de lado y en cruceros', 'Accidentes con fuga', 'Conductores sin seguro o con poco seguro', 'Conductores borrachos o distraídos', 'Choques en la I-10 y el Loop 375', 'Choques de frente', 'Accidentes en estacionamientos', 'Lesiones de pasajeros'],
  },
  whyUs: { en: WHY_EN, es: WHY_ES },
  miniFaq: [
    {
      en: { q: 'Should I give a recorded statement to the other driver’s insurance?', a: 'You are not required to give a recorded statement to the other driver’s insurance company, and it is usually better not to until you talk to a lawyer. Adjusters are trained to ask questions that can be used to reduce or deny your claim. Give them only basic information and call Mario Yague Law at (915) 400-1099 first.' },
      es: { q: '¿Le doy una declaración grabada a la aseguradora del otro conductor?', a: 'No estás obligado a darle una declaración grabada a la aseguradora del otro conductor, y normalmente es mejor no hacerlo hasta hablar con un abogado. Los ajustadores están entrenados para hacer preguntas que pueden usar para bajar o negar tu reclamo. Dales solo datos básicos y llama primero a Mario Yague Law al (915) 400-1099.' },
    },
    {
      en: { q: 'What is the minimum car insurance in Texas?', a: 'Texas requires liability coverage of at least $30,000 per injured person, $60,000 per accident and $25,000 for property damage (often called 30/60/25). In a serious crash that amount can run out fast, so it is important to look at every source of coverage, including your own uninsured/underinsured motorist (UM/UIM) and personal injury protection (PIP).' },
      es: { q: '¿Cuál es el seguro mínimo de auto en Texas?', a: 'Texas exige una cobertura de responsabilidad de al menos $30,000 por persona lesionada, $60,000 por accidente y $25,000 por daños a la propiedad (conocido como 30/60/25). En un choque grave esa cantidad se acaba rápido, por eso es importante revisar todas las coberturas posibles, incluyendo tu propio seguro de conductor no asegurado (UM/UIM) y tu protección de lesiones personales (PIP).' },
    },
    {
      en: { q: 'How long do I have to file a car accident claim in Texas?', a: 'In most cases you have 2 years from the date of the crash to file a personal injury lawsuit in Texas (Texas Civil Practice and Remedies Code §16.003). Claims against a government vehicle can require notice much sooner. Evidence like camera footage disappears in days, so the sooner you call, the better.' },
      es: { q: '¿Cuánto tiempo tengo para reclamar por un choque en Texas?', a: 'En la mayoría de los casos tienes 2 años desde la fecha del choque para presentar una demanda por lesiones en Texas (Código de Práctica Civil y Remedios §16.003). Si el choque fue con un vehículo de gobierno, el aviso puede tener que darse mucho antes. La evidencia, como los videos de cámaras, desaparece en días, así que entre más pronto llames, mejor.' },
    },
  ],
};

export const truckAccidentPage: PracticeAreaContent = {
  slug: 'truck-accident-lawyer-el-paso',
  iconName: 'Truck',
  serviceType: 'Truck Accident Legal Service',
  seo: {
    en: {
      title: '18-Wheeler & Truck Accident Lawyer in El Paso, TX | Mario Yague Law',
      description: 'Hit by an 18-wheeler or semi truck in El Paso or on I-10? Bilingual truck accident lawyer Mario Yague "El Toro". Free consultation: (915) 400-1099.',
    },
    es: {
      title: 'Abogado de Accidentes de Tráiler en El Paso, TX | Mario Yague Law',
      description: '¿Te chocó un tráiler o camión de carga en El Paso o en la I-10? Mario Yague "El Toro", abogado bilingüe de accidentes de tráiler. Consulta gratis: (915) 400-1099.',
    },
  },
  hero: {
    en: { title: 'El Paso 18-Wheeler & Truck Accident Lawyer', subtitle: 'A truck crash is not a normal crash. Behind that truck there is a company, an insurer and a team of lawyers. You need yours.' },
    es: { title: 'Abogado de Accidentes de Tráiler en El Paso', subtitle: 'Un choque con tráiler no es un choque normal. Detrás hay una compañía, una aseguradora y un equipo de abogados. Tú necesitas el tuyo.' },
  },
  overview: {
    en: `El Paso sits on I-10 and next to some of the busiest border crossings in the country, so commercial trucks are everywhere. When an 18-wheeler hits a car, the injuries are usually serious, and the trucking company and its insurer start protecting themselves right away. Truck cases involve federal safety rules, driver logbooks, maintenance records and the truck’s electronic data, and that evidence has to be preserved quickly. Mario Yague Law moves fast to protect your case against the driver, the trucking company and anyone else responsible. ${OFFICE_EN}`,
    es: `El Paso está sobre la I-10 y junto a algunos de los cruces fronterizos más transitados del país, así que hay tráileres por todos lados. Cuando un tráiler choca a un carro, las lesiones casi siempre son graves, y la compañía de transporte y su aseguradora empiezan a protegerse de inmediato. Los casos de tráiler involucran reglas federales de seguridad, bitácoras del chofer, registros de mantenimiento y los datos electrónicos del camión, y esa evidencia hay que asegurarla rápido. Mario Yague Law actúa rápido para proteger tu caso contra el chofer, la compañía de transporte y cualquier otro responsable. ${OFFICE_ES}`,
  },
  cases: {
    en: ['18-wheeler and semi truck crashes', 'Accidents on I-10 and near border crossings', 'Jackknife and rollover accidents', 'Underride accidents', 'Delivery and box truck crashes', 'Tired or overworked truck drivers', 'Overloaded or badly secured cargo', 'Brake and maintenance failures', 'Wide turn and blind spot crashes'],
    es: ['Choques con tráileres de 18 ruedas', 'Accidentes en la I-10 y cerca de los puentes', 'Tráileres en tijera y volcaduras', 'Carros que quedan debajo del tráiler', 'Choques con camiones de reparto', 'Choferes cansados o con exceso de horas', 'Carga mal asegurada o con sobrepeso', 'Fallas de frenos y de mantenimiento', 'Choques por vueltas abiertas y puntos ciegos'],
  },
  whyUs: { en: WHY_EN, es: WHY_ES },
  miniFaq: [
    {
      en: { q: 'Who can be responsible in a truck accident?', a: 'Besides the driver, responsibility can extend to the trucking company, the owner of the trailer, the company that loaded the cargo, a maintenance shop or a parts manufacturer. Interstate trucks must follow Federal Motor Carrier Safety Administration rules, including limits on driving hours. Finding every responsible party matters because it can mean more insurance coverage for your injuries.' },
      es: { q: '¿Quién puede ser responsable en un choque con tráiler?', a: 'Además del chofer, la responsabilidad puede alcanzar a la compañía de transporte, al dueño de la caja, a la empresa que cargó la mercancía, a un taller de mantenimiento o al fabricante de alguna pieza. Los tráileres que cruzan estados deben seguir las reglas de la Administración Federal de Seguridad de Autotransportes, incluyendo límites de horas de manejo. Encontrar a todos los responsables importa porque puede significar más cobertura de seguro para tus lesiones.' },
    },
    {
      en: { q: 'Why is it urgent to call a lawyer after a truck crash?', a: 'Trucks carry electronic logging devices and engine data that record speed, braking and hours of service, and companies keep logbooks and inspection records. That information can be overwritten or lost if nobody asks for it to be preserved. A lawyer can send a preservation letter right away so the evidence is still there when your case needs it.' },
      es: { q: '¿Por qué es urgente llamar a un abogado después de un choque con tráiler?', a: 'Los tráileres traen dispositivos electrónicos que registran velocidad, frenado y horas de manejo, y las compañías guardan bitácoras e inspecciones. Esa información se puede borrar o perder si nadie pide que se conserve. Un abogado puede mandar de inmediato una carta para preservar la evidencia, para que siga ahí cuando tu caso la necesite.' },
    },
    {
      en: { q: 'Do trucks have more insurance than regular cars?', a: 'Usually, yes. Federal rules require most interstate carriers of general freight to carry at least $750,000 in liability coverage, and many carry more. That is far above the Texas minimum for regular cars, which is one reason trucking insurers fight these claims so hard.' },
      es: { q: '¿Los tráileres tienen más seguro que un carro normal?', a: 'Por lo general, sí. Las reglas federales exigen que la mayoría de los transportistas de carga general entre estados tengan al menos $750,000 de cobertura de responsabilidad, y muchos tienen más. Eso es mucho más que el mínimo de Texas para carros normales, y es una de las razones por las que las aseguradoras de transporte pelean tanto estos casos.' },
    },
  ],
};

export const motorcycleAccidentPage: PracticeAreaContent = {
  slug: 'motorcycle-accident-lawyer-el-paso',
  iconName: 'Bike',
  serviceType: 'Motorcycle Accident Legal Service',
  seo: {
    en: {
      title: 'Motorcycle Accident Lawyer in El Paso, TX | Mario Yague Law',
      description: 'Injured in a motorcycle crash in El Paso? Riders get blamed first. Bilingual motorcycle accident lawyer Mario Yague "El Toro". Free consultation: (915) 400-1099.',
    },
    es: {
      title: 'Abogado de Accidentes de Moto en El Paso, TX | Mario Yague Law',
      description: '¿Tuviste un accidente en moto en El Paso? Al motociclista lo culpan primero. Mario Yague "El Toro", abogado bilingüe. Consulta gratis: (915) 400-1099.',
    },
  },
  hero: {
    en: { title: 'El Paso Motorcycle Accident Lawyer', subtitle: 'Drivers say they never saw you. Insurers say it was your fault. We prove what really happened.' },
    es: { title: 'Abogado de Accidentes de Moto en El Paso', subtitle: 'El conductor dice que no te vio. La aseguradora dice que fue tu culpa. Nosotros probamos lo que de verdad pasó.' },
  },
  overview: {
    en: `Motorcycle riders have almost no protection in a crash, so injuries are often severe: broken bones, road rash, head and spine injuries. On top of that, riders face an unfair bias: insurers like to assume the motorcycle was speeding or weaving, and they use that to lower or deny claims. Under Texas law your compensation can be reduced by your share of fault, so fighting that bias from day one matters. Mario Yague Law builds the case with the police report, witnesses, photos and video to show who really caused the crash. ${OFFICE_EN}`,
    es: `En un choque, el motociclista casi no tiene protección, así que las lesiones suelen ser graves: fracturas, raspones, golpes en la cabeza y la columna. Además, los motociclistas enfrentan un prejuicio injusto: a las aseguradoras les gusta suponer que la moto iba rápido o zigzagueando, y lo usan para bajar o negar el reclamo. Con la ley de Texas, tu compensación se puede reducir según tu porcentaje de culpa, por eso es importante pelear contra ese prejuicio desde el primer día. Mario Yague Law arma el caso con el reporte de policía, testigos, fotos y videos para mostrar quién causó realmente el choque. ${OFFICE_ES}`,
  },
  cases: {
    en: ['Left-turn crashes at intersections', 'Lane change and blind spot accidents', 'Rear-end crashes', 'Road hazards and potholes', 'Hit and run accidents', 'Uninsured drivers', 'Passenger injuries', 'Head, spine and road rash injuries'],
    es: ['Choques por vuelta a la izquierda en cruceros', 'Accidentes por cambio de carril y punto ciego', 'Choques por alcance', 'Baches y peligros en el camino', 'Accidentes con fuga', 'Conductores sin seguro', 'Lesiones de pasajeros', 'Lesiones de cabeza, columna y raspones graves'],
  },
  whyUs: { en: WHY_EN, es: WHY_ES },
  miniFaq: [
    {
      en: { q: 'Can I still recover if I was not wearing a helmet?', a: 'Not wearing a helmet does not automatically take away your right to compensation. In Texas, riders 21 and older can legally ride without a helmet if they completed a safety course or have qualifying health insurance. The insurance company may still argue it made your injuries worse, which is why it helps to have a lawyer answer those arguments.' },
      es: { q: '¿Puedo reclamar aunque no traía casco?', a: 'No traer casco no te quita automáticamente el derecho a una compensación. En Texas, los motociclistas de 21 años o más pueden manejar sin casco si tomaron un curso de seguridad o tienen un seguro médico que califique. Aun así, la aseguradora puede decir que eso empeoró tus lesiones, y por eso ayuda tener un abogado que responda a esos argumentos.' },
    },
    {
      en: { q: 'What if the insurance says I was partly at fault?', a: 'Texas uses modified comparative fault: you can recover as long as you are 50% or less at fault, and your award is reduced by your percentage. Insurers often push extra fault onto riders. Evidence like skid marks, damage to the vehicles, witnesses and video can push back on that.' },
      es: { q: '¿Y si la aseguradora dice que tuve parte de la culpa?', a: 'Texas usa la culpa comparativa modificada: puedes recibir compensación mientras tengas 50% o menos de la culpa, y el monto se reduce según tu porcentaje. Las aseguradoras suelen cargarle culpa de más al motociclista. Evidencia como marcas de frenado, los daños en los vehículos, testigos y videos ayuda a responder a eso.' },
    },
    {
      en: { q: 'What should I do after a motorcycle crash?', a: 'Get medical care first, even if you feel fine, because adrenaline can hide injuries. If you can, take photos of the scene, the vehicles and your gear, get witness contacts and a copy of the police report, and keep your damaged helmet and gear. Do not sign anything from the insurance company before talking to a lawyer.' },
      es: { q: '¿Qué hago después de un accidente en moto?', a: 'Primero busca atención médica, aunque te sientas bien, porque la adrenalina puede esconder lesiones. Si puedes, toma fotos de la escena, los vehículos y tu equipo, pide los datos de los testigos y una copia del reporte de policía, y guarda tu casco y tu equipo dañados. No firmes nada de la aseguradora antes de hablar con un abogado.' },
    },
  ],
};

export const pedestrianAccidentPage: PracticeAreaContent = {
  slug: 'pedestrian-accident-lawyer-el-paso',
  iconName: 'Footprints',
  serviceType: 'Pedestrian Accident Legal Service',
  seo: {
    en: {
      title: 'Pedestrian Accident Lawyer in El Paso, TX | Mario Yague Law',
      description: 'Hit by a car while walking or crossing the street in El Paso? Bilingual pedestrian accident lawyer Mario Yague "El Toro". Free consultation: (915) 400-1099.',
    },
    es: {
      title: 'Abogado de Atropellos y Accidentes Peatonales en El Paso, TX | Mario Yague Law',
      description: '¿Te atropellaron caminando o cruzando la calle en El Paso? Mario Yague "El Toro", abogado bilingüe de accidentes peatonales. Consulta gratis: (915) 400-1099.',
    },
  },
  hero: {
    en: { title: 'El Paso Pedestrian Accident Lawyer', subtitle: 'Hit while walking, crossing or waiting at a bus stop? You have rights, even if you do not own a car.' },
    es: { title: 'Abogado de Atropellos en El Paso', subtitle: '¿Te atropellaron caminando, cruzando o esperando el camión? Tienes derechos, aunque no tengas carro.' },
  },
  overview: {
    en: `When a car hits a person on foot, the injuries can change a life. Texas law requires drivers to yield to pedestrians in crosswalks and to watch out for people on the road, and when they fail to do that, they and their insurer can be responsible for your medical care, lost income and pain. Many people do not know that their own auto policy may also help after being hit as a pedestrian. Mario Yague Law looks at every possible source of coverage and handles the claim while you recover. ${OFFICE_EN}`,
    es: `Cuando un carro atropella a una persona, las lesiones le pueden cambiar la vida. La ley de Texas obliga a los conductores a ceder el paso a los peatones en los cruces y a tener cuidado con la gente en la calle, y cuando no lo hacen, ellos y su aseguradora pueden ser responsables de tu atención médica, tus ingresos perdidos y tu dolor. Mucha gente no sabe que su propio seguro de auto también puede ayudar después de un atropello. Mario Yague Law revisa todas las coberturas posibles y se encarga del reclamo mientras tú te recuperas. ${OFFICE_ES}`,
  },
  cases: {
    en: ['Crosswalk accidents', 'Hit while walking in a parking lot', 'Hit and run pedestrian accidents', 'Accidents at bus stops', 'Children and seniors hit by cars', 'Bicycle accidents', 'Drivers backing up or turning', 'Night-time and poor lighting accidents'],
    es: ['Atropellos en cruces peatonales', 'Atropellos en estacionamientos', 'Atropellos con fuga', 'Accidentes en paradas de camión', 'Niños y adultos mayores atropellados', 'Accidentes en bicicleta', 'Conductores que dan reversa o dan vuelta', 'Atropellos de noche o con poca luz'],
  },
  whyUs: { en: WHY_EN, es: WHY_ES },
  miniFaq: [
    {
      en: { q: 'I was hit outside a crosswalk. Do I still have a case?', a: 'Possibly, yes. Drivers in Texas still have a duty to watch for pedestrians and avoid hitting them. Crossing outside a crosswalk can be used to assign you part of the fault, but under Texas modified comparative fault you can still recover as long as you are 50% or less at fault.' },
      es: { q: 'Me atropellaron fuera del cruce peatonal. ¿Todavía tengo caso?', a: 'Es posible que sí. En Texas, los conductores siguen teniendo la obligación de fijarse en los peatones y no atropellarlos. Cruzar fuera del cruce se puede usar para asignarte parte de la culpa, pero con la culpa comparativa modificada de Texas puedes recibir compensación mientras tengas 50% o menos de la culpa.' },
    },
    {
      en: { q: 'What if the driver drove off?', a: 'Call 911 and report it right away, and write down anything you remember about the car. Even if the driver is never found, your own uninsured motorist (UM) coverage or personal injury protection (PIP) may help pay for your injuries. Nearby businesses may have camera footage, but it is often deleted quickly.' },
      es: { q: '¿Y si el conductor se dio a la fuga?', a: 'Llama al 911 y repórtalo de inmediato, y anota todo lo que recuerdes del carro. Aunque nunca encuentren al conductor, tu propio seguro de conductor no asegurado (UM) o tu protección de lesiones personales (PIP) pueden ayudar a pagar tus lesiones. Los negocios cercanos pueden tener video, pero muchas veces lo borran rápido.' },
    },
    {
      en: { q: 'Can my own car insurance help if I was walking?', a: 'In many cases, yes. Personal injury protection (PIP) in Texas can cover you even when you are hit as a pedestrian, and uninsured/underinsured motorist coverage may apply if the driver had little or no insurance. Every policy is different, so we review yours during the free consultation.' },
      es: { q: '¿Mi propio seguro de auto me ayuda si iba caminando?', a: 'En muchos casos, sí. La protección de lesiones personales (PIP) en Texas te puede cubrir aunque te hayan atropellado como peatón, y el seguro de conductor no asegurado puede aplicar si el conductor tenía poco o nada de seguro. Cada póliza es diferente, por eso revisamos la tuya en la consulta gratis.' },
    },
  ],
};

export const rideshareAccidentPage: PracticeAreaContent = {
  slug: 'uber-lyft-accident-lawyer-el-paso',
  iconName: 'Smartphone',
  serviceType: 'Rideshare Accident Legal Service',
  seo: {
    en: {
      title: 'Uber & Lyft Accident Lawyer in El Paso, TX | Mario Yague Law',
      description: 'Hurt in an Uber or Lyft crash in El Paso, as a passenger, driver or another motorist? Bilingual rideshare accident lawyer Mario Yague. Free consultation: (915) 400-1099.',
    },
    es: {
      title: 'Abogado de Accidentes de Uber y Lyft en El Paso, TX | Mario Yague Law',
      description: '¿Te lastimaste en un choque de Uber o Lyft en El Paso, como pasajero, chofer u otro conductor? Mario Yague, abogado bilingüe. Consulta gratis: (915) 400-1099.',
    },
  },
  hero: {
    en: { title: 'El Paso Uber & Lyft Accident Lawyer', subtitle: 'Passenger, driver or the other car: there is usually more insurance than you think.' },
    es: { title: 'Abogado de Accidentes de Uber y Lyft en El Paso', subtitle: 'Pasajero, chofer o el otro carro: casi siempre hay más seguro del que crees.' },
  },
  overview: {
    en: `Rideshare crashes are confusing because several insurance policies can apply: the driver’s personal policy, the coverage Uber or Lyft carries, and the policy of any other driver involved. Which one pays depends on whether the app was on and whether a trip was in progress. Under Texas law, rideshare companies must carry at least $1 million in liability coverage while a driver is on a trip. Mario Yague Law sorts out who is responsible and makes the right claims for you. ${OFFICE_EN}`,
    es: `Los choques de Uber y Lyft son confusos porque pueden aplicar varios seguros: el seguro personal del chofer, la cobertura de Uber o Lyft y el seguro de cualquier otro conductor involucrado. Cuál paga depende de si la app estaba prendida y si había un viaje en curso. Con la ley de Texas, las compañías de viajes deben tener al menos $1 millón de cobertura de responsabilidad mientras el chofer está en un viaje. Mario Yague Law aclara quién es responsable y hace los reclamos correctos por ti. ${OFFICE_ES}`,
  },
  cases: {
    en: ['Injured Uber or Lyft passengers', 'Rideshare drivers hit by another car', 'Drivers or pedestrians hit by a rideshare car', 'Crashes while the app was on but no trip', 'Delivery app drivers (food and packages)', 'Disputes over which insurance pays'],
    es: ['Pasajeros de Uber o Lyft lesionados', 'Choferes de Uber o Lyft chocados por otro carro', 'Conductores o peatones chocados por un Uber', 'Choques con la app prendida pero sin viaje', 'Repartidores de apps de comida y paquetes', 'Pleitos sobre qué seguro debe pagar'],
  },
  whyUs: { en: WHY_EN, es: WHY_ES },
  miniFaq: [
    {
      en: { q: 'I was a passenger in an Uber. Who pays for my injuries?', a: 'As a passenger you are usually not at fault, so the question is which driver caused the crash. If it was the rideshare driver, the company’s coverage for active trips may apply. If it was another driver, their insurance is first in line, and the rideshare policy may still help if that driver had little or no coverage.' },
      es: { q: 'Iba de pasajero en un Uber. ¿Quién paga mis lesiones?', a: 'Como pasajero normalmente no tienes la culpa, así que la pregunta es qué conductor causó el choque. Si fue el chofer de Uber, puede aplicar la cobertura de la compañía para viajes en curso. Si fue otro conductor, su seguro es el primero en responder, y el seguro de la app todavía puede ayudar si ese conductor tenía poco o nada de seguro.' },
    },
    {
      en: { q: 'What should I save after a rideshare crash?', a: 'Take screenshots of the trip in the app, including the driver’s name, the car and the time. Keep the receipt or trip email, photos of the scene and the police report number. Report the crash in the app as well, but talk to a lawyer before giving a detailed statement to any insurer.' },
      es: { q: '¿Qué debo guardar después de un choque de Uber o Lyft?', a: 'Toma capturas de pantalla del viaje en la app, con el nombre del chofer, el carro y la hora. Guarda el recibo o el correo del viaje, fotos de la escena y el número del reporte de policía. Reporta el choque en la app también, pero habla con un abogado antes de darle una declaración detallada a cualquier aseguradora.' },
    },
    {
      en: { q: 'I drive for Uber or Lyft and got hit. What now?', a: 'If another driver caused the crash, you can make a claim against their insurance. Depending on whether you were on a trip, the company’s policy or your own coverage may also apply. Rideshare drivers are usually treated as independent contractors, so this is not handled like a regular workplace injury claim.' },
      es: { q: 'Manejo para Uber o Lyft y me chocaron. ¿Qué hago?', a: 'Si otro conductor causó el choque, puedes hacer un reclamo a su seguro. Dependiendo de si estabas en un viaje, también puede aplicar la póliza de la compañía o tu propia cobertura. Normalmente a los choferes de apps los tratan como contratistas independientes, así que esto no se maneja como un accidente de trabajo normal.' },
    },
  ],
};

export const accidentPages: PracticeAreaContent[] = [
  carAccidentPage,
  truckAccidentPage,
  motorcycleAccidentPage,
  pedestrianAccidentPage,
  rideshareAccidentPage,
];

/** Nombre corto para enlaces entre páginas */
export const accidentLinks: { slug: string; en: string; es: string }[] = [
  { slug: 'car-accident-lawyer-el-paso', en: 'Car accidents', es: 'Accidentes de auto' },
  { slug: 'truck-accident-lawyer-el-paso', en: '18-wheelers & trucks', es: 'Tráileres y camiones' },
  { slug: 'motorcycle-accident-lawyer-el-paso', en: 'Motorcycles', es: 'Motos' },
  { slug: 'pedestrian-accident-lawyer-el-paso', en: 'Pedestrians', es: 'Peatones y atropellos' },
  { slug: 'uber-lyft-accident-lawyer-el-paso', en: 'Uber & Lyft', es: 'Uber y Lyft' },
];
