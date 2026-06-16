import { Party, Dilemma } from "../types";

export const PARTIES: Party[] = [
  {
    id: "prm",
    name: "Partido Revolucionario Moderno",
    shortName: "PRM",
    description: "Partido oficialista de corte sociodemócrata y centrista, promotor de la estabilidad macroeconómica, fideicomisos público-privados y atracción de inversión extranjera.",
    color: "blue",
    gradient: "from-sky-500 to-blue-700",
    textColor: "text-blue-500",
    logo: "🦁",
    ideology: "Socioliberalismo y Modernización",
    motto: "El cambio continúa, reformas modernas y transparencia gubernamental."
  },
  {
    id: "pld",
    name: "Partido de la Liberación Dominicana",
    shortName: "PLD",
    description: "Partido tradicional de centroizquierda, motor histórico de grandes infraestructuras viales, programas sociales amplios y modernización del transporte.",
    color: "purple",
    gradient: "from-fuchsia-600 to-indigo-800",
    textColor: "text-purple-500",
    logo: "⭐",
    ideology: "Socialdemocracia Desarrollista",
    motto: "Progreso comprobado, bienestar para la gente y obras de valor."
  },
  {
    id: "fp",
    name: "Fuerza del Pueblo",
    shortName: "FP",
    description: "Facción de liderazgo nacionalista y constitucionalista de centro, defensora del fomento tecnológico local, la soberanía legal estricta y el desarrollo agrícola campesino.",
    color: "green",
    gradient: "from-green-600 to-emerald-800",
    textColor: "text-emerald-500",
    logo: "☘️",
    ideology: "Constitucionalismo y Soberanía",
    motto: "Defensa de la Constitución Dominicana, soberanía fuerte y comida barata."
  },
  {
    id: "alp",
    name: "Alianza País",
    shortName: "ALPAIS",
    description: "Partido progresista enfocado en reformas anticorrupción severas, finanzas públicas limpias, defensa de los derechos de género y justicia laboral joven.",
    color: "teal",
    gradient: "from-teal-400 to-emerald-600",
    textColor: "text-teal-400",
    logo: "🕊️",
    ideology: "Progresismo e Institucionalidad",
    motto: "Por un país honesto, fin de la impunidad y bienestar social verdadero."
  }
];

export const DILEMMAS: Dilemma[] = [
  {
    id: 1,
    question: "¿Debería sancionarse con prisión y multas severas a quienes compartan noticias falsas o críticas de altos funcionarios en redes (llamada Ley Mordaza)?",
    category: "Libertad de Expresión",
    explanation: "El proyecto busca combatir el ciberacoso y la difamación cibernética, pero opositores y gremios de prensa advierten que se presta a persecución política de manifestantes y periodistas.",
    alignments: {
      prm: {
        score: 2,
        voteOption: "A favor",
        argument: "Es imperioso salvaguardar el orden digital, la honra de las personas y la seguridad del Estado ante campañas coordinadas de desinformación cibernética.",
        realSource: {
          lawId: "LEY-01-24",
          lawName: "Ley 1-24 que regula el Sistema Nacional de Inteligencia (DNI)",
          voteOption: "A favor",
          argument: "Defendieron que el estado necesita facultades de ciberdelincuencia rápidas para evitar fraudes, hackeos institucionales y noticias desestabilizantes.",
          date: "10/01/24"
        }
      },
      pld: {
        score: -2,
        voteOption: "En contra",
        argument: "Se trata de un intento directo por intimidar el disenso ciudadano e instaurar una vigilancia autoritaria ilegal sobre cualquier usuario de redes.",
        realSource: {
          lawId: "LEY-01-24",
          lawName: "Ley 1-24 que regula el Sistema Nacional de Inteligencia (DNI)",
          voteOption: "En contra",
          argument: "Votaron en bloque de rechazo aduciendo que obligar a entregar datos personales a inteligencia militar sin orden de un juez viola los derechos fundamentales del pueblo.",
          date: "10/01/24"
        }
      },
      fp: {
        score: -2,
        voteOption: "En contra",
        argument: "La Constitución dominicana protege celosamente el derecho a la libre expresión sin censura previa. Forzar la entrega de información personal es inconstitucional.",
        realSource: {
          lawId: "LEY-01-24",
          lawName: "Ley 1-24 que regula el Sistema Nacional de Inteligencia (DNI)",
          voteOption: "En contra",
          argument: "Su bancada denunció el resurgimiento del espionaje e interpuso recursos legales de inconstitucionalidad por ante el Tribunal Constitucional.",
          date: "10/01/24"
        }
      },
      alp: {
        score: -2,
        voteOption: "En contra",
        argument: "Los políticos corruptos buscan escudarse tras esta enmienda punitiva para callar las denuncias de peculado del erario público que hace el periodismo independiente dominicano.",
        realSource: {
          lawId: "LEY-01-24",
          lawName: "Ley 1-24 que regula el Sistema Nacional de Inteligencia (DNI)",
          voteOption: "En contra",
          argument: "Votaron vehementemente en contra y marcharon junto a la juventud por considerar que mermaba libertades ganadas tras la tiranía trujillista.",
          date: "10/01/24"
        }
      }
    }
  },
  {
    id: 2,
    question: "¿Debería eliminarse o limitarse el 'Pago de la Cesantía' en la reforma del Código de Trabajo para incentivar a las pymes a contratar más jóvenes dominicanos?",
    category: "Reforma Laboral",
    explanation: "Lobbies patronales afirman que el pasivo de cesantía desincentiva el empleo y asfixia a pequeños negocios, mientras sindicatos explican que es la única garantía de auxilio laboral en el país.",
    alignments: {
      prm: {
        score: 1,
        voteOption: "A favor",
        argument: "Es preciso flexibilizar las obligaciones del empleador para que las pymes registren formalmente a los jóvenes sin temor a la quiebra judicial de indemnizaciones.",
        realSource: {
          lawId: "REFORMA-TRABAJO-RD",
          lawName: "Proyecto de Ley de Modificación al Código de Trabajo dominicano",
          voteOption: "A favor",
          argument: "Impulsaron simplificar los costes indirectos de indemnización, proponiendo mecanismos alternos como planes de pensiones complementarios obligatorios de capitalización.",
          date: "18/09/25"
        }
      },
      pld: {
        score: -1,
        voteOption: "En contra",
        argument: "La cesantía es un derecho adquirido histórico sagrado del pueblo dominicano que no puede arriesgarse bajo la excusa de fomentar empleos informales precarios.",
        realSource: {
          lawId: "REFORMA-TRABAJO-RD",
          lawName: "Proyecto de Ley de Modificación al Código de Trabajo dominicano",
          voteOption: "En contra",
          argument: "Votaron en contra indicando que cualquier retroceso laboral arriesga la paz de miles de hogares que dependen de este ahorro acumulado de despido.",
          date: "18/09/25"
        }
      },
      fp: {
        score: -2,
        voteOption: "En contra",
        argument: "Eliminar la cesantía degrada las bases familiares nacionales. Los empresarios deben competir con productividad, no devaluando la indemnización mínima del obrero.",
        realSource: {
          lawId: "REFORMA-TRABAJO-RD",
          lawName: "Proyecto de Ley de Modificación al Código de Trabajo dominicano",
          voteOption: "En contra",
          argument: "Su líder reafirmó el rechazo tajante de la franquicia partidaria ante la propuesta del consejo de empresarios dominicanos del sector privado.",
          date: "18/09/25"
        }
      },
      alp: {
        score: -2,
        voteOption: "En contra",
        argument: "El gobierno dominicano busca ceder ante las multinacionales de Call Center y zonas francas a expensas de la miseria obrera. Exigimos reducir la jornada laboral manteniendo la cesantía intacta.",
        realSource: {
          lawId: "REFORMA-TRABAJO-RD",
          lawName: "Proyecto de Ley de Modificación al Código de Trabajo dominicano",
          voteOption: "En contra",
          argument: "Defendieron sancionar penalmente a las empresas que realicen fraudes corporativos mediante contratos temporales engañosos para evadir la antigüedad real de la plantilla.",
          date: "18/09/25"
        }
      }
    }
  },
  {
    id: 3,
    question: "¿Debería eliminarse la exención fiscal a las compras por internet de menos de $200 dólares en Courier para proteger al comercio convencional del país?",
    category: "Reforma Fiscal",
    explanation: "Comerciantes locales acusan de competencia desleal de plataformas como Shein o Amazon, mientras los jóvenes defienden que los Courier facilitan adquirir bienes baratos inaccesibles localmente.",
    alignments: {
      prm: {
        score: 2,
        voteOption: "A favor",
        argument: "El incremento de la base de recaudación fiscal nacional es indispensable para reducir la deuda externa de la nación y amparar las redes viales modernas del Cibao.",
        realSource: {
          lawId: "MOD-FISCAL-24",
          lawName: "Proyecto de Ley de Modernización Fiscal dominicana",
          voteOption: "A favor",
          argument: "Lideraron la moción para equiparar la tasa del consumidor que compra fuera con el tendero que importa pagando aranceles en muelles aduanales.",
          date: "12/10/24"
        }
      },
      pld: {
        score: -2,
        voteOption: "En contra",
        argument: "Quitar este escape de compras de bajo costo golpea de forma demoledora el bolsillo de la juventud universitaria de clase media-baja dominicana.",
        realSource: {
          lawId: "MOD-FISCAL-24",
          lawName: "Proyecto de Ley de Modernización Fiscal dominicana",
          voteOption: "En contra",
          argument: "Rechazaron el gravamen sosteniendo que el comercio doméstico tradicional está encarecido y abusivo y que los courier son el desahogo del consumidor común.",
          date: "12/10/24"
        }
      },
      fp: {
        score: -2,
        voteOption: "En contra",
        argument: "Esta reforma fiscal representa un paquete asfixiante que el gobierno propone por haber derrochado fondos millonarios en nóminas e instituciones superfluas.",
        realSource: {
          lawId: "MOD-FISCAL-24",
          lawName: "Proyecto de Ley de Modernización Fiscal dominicana",
          voteOption: "En contra",
          argument: "Se opusieron radicalmente al gravamen arancelario del ITBIS para las compras menores de $200 USD que dinamizan los hogares populares.",
          date: "12/10/24"
        }
      },
      alp: {
        score: -1,
        voteOption: "En contra",
        argument: "Se estrangula al pueblo y autónomos digitales con aranceles mientras se preservan millonarias exenciones impositivas vitalicias a oligarquías hoteleras tradicionales.",
        realSource: {
          lawId: "MOD-FISCAL-24",
          lawName: "Proyecto de Ley de Modernización Fiscal dominicana",
          voteOption: "En contra",
          argument: "Sometieron enmiendas a favor de gravar los grandes capitales líquidos financieros en vez de liquidar las opciones baratas de ropa y tecnología de la juventud.",
          date: "12/10/24"
        }
      }
    }
  },
  {
    id: 4,
    question: "¿Debería despenalizarse el aborto en las 'tres causales' dentro del Código Penal Dominicano, legalizándolo ante violación, incesto o peligro de muerte materna?",
    category: "Salud y Derechos",
    explanation: "Colectivos feministas exigen salvaguardar la salud y dignidad reproductiva de las mujeres y frenar las muertes maternas clandestinas, frente a férrea oposición de iglesias Católica y Evangélica dominicanas.",
    alignments: {
      prm: {
        score: 0,
        voteOption: "Abstención",
        argument: "El oficialismo se ampara en posturas diversas dentro del congreso para posponer un fallo unificado y priorizar la aprobación general del Código Penal.",
        realSource: {
          lawId: "COD-PENAL-RD",
          lawName: "Proyecto de Ley de Reforma al Código Penal de la República Dominicana",
          voteOption: "Abstención",
          argument: "Muchos de sus diputados votaron para desgajar las tres causales del código base y postularlo en una ley especial paralela interminable.",
          date: "04/07/24"
        }
      },
      pld: {
        score: -1,
        voteOption: "En contra",
        argument: "Prevalece en nuestra militancia la prudencia parlamentaria tradicional ante la jerarquía eclesiástica dominicana del episcopado en pro de la vida.",
        realSource: {
          lawId: "COD-PENAL-RD",
          lawName: "Proyecto de Ley de Reforma al Código Penal de la República Dominicana",
          voteOption: "En contra",
          argument: "Votaron por mayoría en contra de incorporar las tres causales directas dentro de la reforma punitiva general.",
          date: "04/07/24"
        }
      },
      fp: {
        score: -2,
        voteOption: "En contra",
        argument: "Nuestra constitución dominicana blinda el sagrado derecho inviolable a la existencia humana plena desde su misma concepción celular biológica.",
        realSource: {
          lawId: "COD-PENAL-RD",
          lawName: "Proyecto de Ley de Reforma al Código Penal de la República Dominicana",
          voteOption: "En contra",
          argument: "Sostuvieron de forma clara la inconstitucionalidad de cualquier figura de interrupción intencionada del embarazo o aborto inducido.",
          date: "04/07/24"
        }
      },
      alp: {
        score: 2,
        voteOption: "A favor",
        argument: "La soberanía sobre el cuerpo propio es un derecho humano inalienable. Penar la salud de mujeres dominicanas en situaciones extremas es cobardía estatal.",
        realSource: {
          lawId: "COD-PENAL-RD",
          lawName: "Proyecto de Ley de Reforma al Código Penal de la República Dominicana",
          voteOption: "A favor",
          argument: "Copromovieron campamentos frente al Congreso Nacional dominicano defendiendo el derecho cívico de las mujeres en las tres causales integrales básicas.",
          date: "04/07/24"
        }
      }
    }
  },
  {
    id: 5,
    question: "¿Debería sustituirse el seguro de pensiones de las AFP corporativas de los bancos dominicanos y crear una AFP pública y solidaria administrada por el Estado?",
    category: "Seguridad Social",
    explanation: "Críticos de las AFP privadas aducen que devuelven pensiones ínfimas de miseria reteniendo jugosas comisiones corporativas bancarias, mientras defensores prevén riesgos de desfalco estatal crónico.",
    alignments: {
      prm: {
        score: -1,
        voteOption: "En contra",
        argument: "Reemplazar las administraciones financieras privadas de tajo debilita el mercado de valores y crédito dominicano en que basamos el crecimiento económico continuo.",
        realSource: {
          lawId: "CONSEJO-CSS-87",
          lawName: "Resolución de Reforma a la Ley 87-01 de Seguridad Social",
          voteOption: "En contra",
          argument: "Se opusieron a estatalizar los fondos de pensiones de capitalización individual dominicanos proponiendo leves controles del tope de ganancias de los bancos.",
          date: "25/08/25"
        }
      },
      pld: {
        score: -1,
        voteOption: "En contra",
        argument: "El sistema cooperativo requiere una reforma regulatoria estricta, pero la confiscación estatal de los recursos del trabajador dominicano por decreto es altamente imprudente.",
        realSource: {
          lawId: "CONSEJO-CSS-87",
          lawName: "Resolución de Reforma a la Ley 87-01 de Seguridad Social",
          voteOption: "En contra",
          argument: "Votaron negativamente alegando el riesgo para la estabilidad de la reserva del banco central de República Dominicana.",
          date: "25/08/25"
        }
      },
      fp: {
        score: -1,
        voteOption: "En contra",
        argument: "Es urgente aumentar la pensión mínima y devolver fondos a afiliados en emergencias, pero traspasarlo todo a burocracias públicas de turno invita a desfalcos políticos.",
        realSource: {
          lawId: "CONSEJO-CSS-87",
          lawName: "Resolución de Reforma a la Ley 87-01 de Seguridad Social",
          voteOption: "En contra",
          argument: "Resistieron la disolución de los esquemas bancarios propiciando la fiscalización y castigo en caso de retención indebida de rentas obreras.",
          date: "25/08/25"
        }
      },
      alp: {
        score: 2,
        voteOption: "A favor",
        argument: "Las AFP y ARS privadas operan como un cartel multimillonario explotador legal que lucra a un consorcio de banqueros dominicanos a expensas de la vejez desvalida dominicana.",
        realSource: {
          lawId: "CONSEJO-CSS-87",
          lawName: "Resolución de Reforma a la Ley 87-01 de Seguridad Social",
          voteOption: "A favor",
          argument: "Lideraron el proyecto legislativo alternativo exigiendo crear un fondo nacional de pensiones unificado sin fines de lucro privado.",
          date: "25/08/25"
        }
      }
    }
  },
  {
    id: 6,
    question: "¿Debería el gobierno seguir financiando y levantando la 'Verja Perimetral Fronteriza Inteligente' (Muro) con Haití para disuadir la inmigración irregular masiva?",
    category: "Frontera y Soberanía",
    explanation: "Muchos argumentan salvaguardar la estabilidad demográfica, mercado laboral e institucionalidad del país frente al caos del vecino país, mientras activistas critican el gasto colosal.",
    alignments: {
      prm: {
        score: 2,
        voteOption: "A favor",
        argument: "La soberanía territorial y el control aduanero seguro representan una prioridad nacional inamovible para asentar un clima de paz en toda la isla.",
        realSource: {
          lawId: "PRESUP-VERJA-ESTATAL",
          lawName: "Partida de Fomento al Sistema Tecnológico Perimetral de Frontera",
          voteOption: "A favor",
          argument: "Destinaron miles de millones para erigir la estructura física y equiparla con sensores de movimiento y drones de reconocimiento militar.",
          date: "21/04/25"
        }
      },
      pld: {
        score: 2,
        voteOption: "A favor",
        argument: "El patrimonio fronterizo es una tarea del estado prioritaria, aunque exigimos auditorías para asegurar que las licitaciones no sirvan para sobredimensionar la renta de constructores políticos.",
        realSource: {
          lawId: "PRESUP-VERJA-ESTATAL",
          lawName: "Partida de Fomento al Sistema Tecnológico Perimetral de Frontera",
          voteOption: "A favor",
          argument: "Respaldaron la dotación presupuestaria amparándose en la defensa irrenunciable de la República Dominicana ante el desgobierno de Puerto Príncipe.",
          date: "21/04/25"
        }
      },
      fp: {
        score: 2,
        voteOption: "A favor",
        argument: "Votamos afirmativamente por la salvaguarda de nuestro de por sí tensionado mercado laboral, hospitales públicos dominicanos y equilibrio territorial.",
        realSource: {
          lawId: "PRESUP-VERJA-ESTATAL",
          lawName: "Partida de Fomento al Sistema Tecnológico Perimetral de Frontera",
          voteOption: "A favor",
          argument: "Votaron a favor urgiendo a militarizar estrictamente los cruces migratorios fronterizos ante carteles terrestres.",
          date: "21/04/25"
        }
      },
      alp: {
        score: -1,
        voteOption: "En contra",
        argument: "La verja es un monumento demagógico ineficaz de gasto excesivo dominicano que no mitiga el tráfico fronterizo corrupto de sobornos a militares en los peajes militares.",
        realSource: {
          lawId: "PRESUP-VERJA-ESTATAL",
          lawName: "Partida de Fomento al Sistema Tecnológico Perimetral de Frontera",
          voteOption: "En contra",
          argument: "Se abstuvieron de apoyar la resolución denunciando abusos flagrantes contra los derechos civiles fundamentales en la frontera terrestre.",
          date: "21/04/25"
        }
      }
    }
  },
  {
    id: 7,
    question: "¿Deberían revocarse los incentivos fiscales de exención de impuestos del Art. 34 y 39 de la Ley de Cine dominicana para usar esos fondos en salud pública?",
    category: "Fomento de Cultura",
    explanation: "Hacienda indica que estimula el desvío de impuestos de grandes marcas a productoras de cine con nula eficiencia fiscal real para el erario, mientras cineastas defienden que fomenta empleos.",
    alignments: {
      prm: {
        score: 2,
        voteOption: "A favor",
        argument: "República Dominicana no puede seguir subsidiando millonariamente películas que no generan retornos demostrables a costa del ITBIS de la canasta básica dominicana.",
        realSource: {
          lawId: "MOD-FISCAL-CINE-34",
          lawName: "Derogación de Exenciones del Sector Cinematográfico (Ley 108-10)",
          voteOption: "A favor",
          argument: "Impulsaron derogar los subsidios preferenciales del cine dominicano en el marco de la reforma tributaria nacional de modernización fiscal dominicana.",
          date: "14/10/24"
        }
      },
      pld: {
        score: -2,
        voteOption: "En contra",
        argument: "El cine local ha democratizado el talento joven de los sectores vulnerables colocándonos en el mapa mundial como plataforma fílmica caribeña.",
        realSource: {
          lawId: "MOD-FISCAL-CINE-34",
          lawName: "Derogación de Exenciones del Sector Cinematográfico (Ley 108-10)",
          voteOption: "En contra",
          argument: "Defendieron mantener la ley argumentando que por cada peso exonerado se activa una cadena de logística, hoteles y transporte de miles de empleos directos e indirectos.",
          date: "14/10/24"
        }
      },
      fp: {
        score: -2,
        voteOption: "En contra",
        argument: "Destruir una industria joven ya afincada por desesperación recaudatoria representa un grave error técnico que daña la seguridad jurídica y marca país del territorio nacional.",
        realSource: {
          lawId: "MOD-FISCAL-CINE-34",
          lawName: "Derogación de Exenciones del Sector Cinematográfico (Ley 108-10)",
          voteOption: "En contra",
          argument: "Su bancada obstruyó el desmantelamiento de los incentivos en comisiones del senado de la República dominicana en defensa legal artística.",
          date: "14/10/24"
        }
      },
      alp: {
        score: -1,
        voteOption: "En contra",
        argument: "Es preciso auditar y frenar abusos de marcas fantasmas y facturas falsas que lavan impuestos en el cine, pero desmantelar la ley destruye la cultura independiente joven ciegamente.",
        realSource: {
          lawId: "MOD-FISCAL-CINE-34",
          lawName: "Derogación de Exenciones del Sector Cinematográfico (Ley 108-10)",
          voteOption: "En contra",
          argument: "Propusieron limitar topes por película y democratizar el fondo para directores noveles en lugar de eliminar el fomento completo por capricho fiscal.",
          date: "14/10/24"
        }
      }
    }
  },
  {
    id: 8,
    question: "¿Debería sancionarse y registrarse a los motoconchos y repartidores de Rappi/PedidosYa mediante multas, chalecos con código QR obligatorio y prohibición de parrillero nocturno?",
    category: "Movilidad y Tránsito",
    explanation: "Se busca paliar el caos vial y asaltos rápidos nocturnos cometidos comúnmente en motores de dos ruedas, mientras repartidores denuncian acoso constante policial en las calles.",
    alignments: {
      prm: {
        score: 2,
        voteOption: "A favor",
        argument: "Es una enmienda drástica pero necesaria para asentar controles de seguridad ciudadana frente a la proliferación de atracos urbanos dominicanos.",
        realSource: {
          lawId: "REGISTRO-INTRANT-MOTO",
          lawName: "Plan de Registro de Motocicletas y Platos QR por INTRANT",
          voteOption: "A favor",
          argument: "Fustigaron el arraigo de transgresión vial en motores requiriendo licencias de tránsito de delivery obligatorias.",
          date: "02/11/24"
        }
      },
      pld: {
        score: -1,
        voteOption: "En contra",
        argument: "Acosan al delivery informal hambriento que subsiste el día a día para tapar el fracaso del gobierno en capturar a las verdaderas mafias organizadas.",
        realSource: {
          lawId: "REGISTRO-INTRANT-MOTO",
          lawName: "Plan de Registro de Motocicletas y Platos QR por INTRANT",
          voteOption: "En contra",
          argument: "Rechazaron medidas punitivas contra motoconchonistas alegando que es el único desahogo de transporte barato de la clase trabajadora de Santo Domingo.",
          date: "02/11/24"
        }
      },
      fp: {
        score: -1,
        voteOption: "En contra",
        argument: "El INTRANT busca recaudar con multas excesivas al motoconchista que carece de salario mínimo, en lugar de regular con educación vial y ordenamiento inteligente.",
        realSource: {
          lawId: "REGISTRO-INTRANT-MOTO",
          lawName: "Plan de Registro de Motocicletas y Platos QR por INTRANT",
          voteOption: "En contra",
          argument: "Critican la parálisis administrativa en modernizar peajes de semáforos y los planes de chalecos inservibles de administradores municipales.",
          date: "02/11/24"
        }
      },
      alp: {
        score: -2,
        voteOption: "En contra",
        argument: "Los delivery merecen seguro de accidentes obligatorios sufragados por las multinacionales y carriles preferenciales seguros, no redadas coercitivas corruptas de la DIGESETT.",
        realSource: {
          lawId: "REGISTRO-INTRANT-MOTO",
          lawName: "Plan de Registro de Motocicletas y Platos QR por INTRANT",
          voteOption: "En contra",
          argument: "Respaldaron el derecho sindical cívico de la juventud de entregas demandando el cese de extorsiones por motor retenido en destacamentos policiales.",
          date: "02/11/24"
        }
      }
    }
  },
  {
    id: 9,
    question: "¿Debería el Congreso dominicano desestimar los 'Fideicomisos Públicos' para activos clave y priorizar que la licitación sea 100% estatal bajo la Ley de Compras y Contrataciones?",
    category: "Fideicomisos",
    explanation: "El esquema de fideicomiso facilita alianzas de inversión en Cabo Rojo-Pedernales o Punta Catalina con agilidad empresarial, pero críticos denuncian que propicia privatización eludiendo la fiscalización de compras públicas.",
    alignments: {
      prm: {
        score: -2,
        voteOption: "En contra",
        argument: "El fideicomiso público-privado es el puntal moderno indispensable para levantar puertos de cruceros y carreteras sin aumentar el ahogo de deuda del erario nacional.",
        realSource: {
          lawId: "LEY-21-23-FIDEI",
          lawName: "Ley de Regulación de Fideicomisos Públicos en la República Dominicana",
          voteOption: "En contra",
          argument: "Articularon e impulsaron con mayoría absoluta la ley que permite delegar el desarrollo de recursos a comisiones autónomas fiduciarias dominicanas.",
          date: "14/02/23"
        }
      },
      pld: {
        score: 2,
        voteOption: "A favor",
        argument: "Los fideicomisos transfieren de forma solapada activos y plantas termosolares estatales a manos de comités financieros dominicanos afines.",
        realSource: {
          lawId: "LEY-21-23-FIDEI",
          lawName: "Ley de Regulación de Fideicomisos Públicos en la República Dominicana",
          voteOption: "A favor",
          argument: "Opositores acérrimos denunciando el desapalancamiento del estado y la entrega disfrazada de riquezas colectivas a clanes corporativos.",
          date: "14/02/23"
        }
      },
      fp: {
        score: 2,
        voteOption: "A favor",
        argument: "Es inaceptable eximir a los fideicomisos públicos de someterse rigurosamente a las auditorías directas fiscales de la Ley de Compras y Contrataciones del Estado.",
        realSource: {
          lawId: "LEY-21-23-FIDEI",
          lawName: "Ley de Regulación de Fideicomisos Públicos en la República Dominicana",
          voteOption: "A favor",
          argument: "Votaron en bloque por el rechazo alertando del debilitamiento de los controles del Congreso Dominicano sobre la enajenación de canteras nacionales.",
          date: "14/02/23"
        }
      },
      alp: {
        score: 2,
        voteOption: "A favor",
        argument: "Representa el despojo rapaz de los recursos costeros naturales de Pedernales y la termoeléctrica Punta Catalina para enriquecer oligarquías bancarias insaciables de siempre.",
        realSource: {
          lawId: "LEY-21-23-FIDEI",
          lawName: "Ley de Regulación de Fideicomisos Públicos en la República Dominicana",
          voteOption: "A favor",
          argument: "Exigieron que los activos rinden cuentas estrictas bajo la Cámara de Cuentas dominicana y recusaron la privatización indirecta de las playas nacionales.",
          date: "14/02/23"
        }
      }
    }
  },
  {
    id: 10,
    question: "¿Debería prohibirse tajantemente la venta y comercialización de cigarrillos aromáticos electrónicos o vapes en República Dominicana para frenar adicciones en aulas?",
    category: "Salud Escolar",
    explanation: "Gremios médicos dominicanos alertan de un flagelo grave de afección pulmonar e importación descontrolada de nicotina sintetizada química en jóvenes, frente a defensores de la libre venta regulada a mayores.",
    alignments: {
      prm: {
        score: 2,
        voteOption: "A favor",
        argument: "Proteger la salud coronaria de los niños aventaja cualquier afán recaudatorio comercial. Los vapes dañan las capacidades de estudio de las escuelas del MINERD.",
        realSource: {
          lawId: "PROY-LEY-VAPES-RD",
          lawName: "Proyecto de Ley de Prohibición, Regulación y Sanción de Sistemas de Vaporizadores",
          voteOption: "A favor",
          argument: "Se inclinaron a favor de prohibir de forma total el uso de aparatos de nicotina en parques urbanos infantiles y recintos formativos dominicanos.",
          date: "26/05/25"
        }
      },
      pld: {
        score: 2,
        voteOption: "A favor",
        argument: "La proliferación del humo químico aromatizado de importaciones desreguladas de adicciones en los adolescentes exige controles estatales estrictos.",
        realSource: {
          lawId: "PROY-LEY-VAPES-RD",
          lawName: "Proyecto de Ley de Prohibición, Regulación y Sanción de Sistemas de Vaporizadores",
          voteOption: "A favor",
          argument: "Aportaron votos favorables manifestando el riesgo inminente de una epidemia respiratoria prematura de la juventud obrera urbana dominicana.",
          date: "26/05/25"
        }
      },
      fp: {
        score: 2,
        voteOption: "A favor",
        argument: "Es deber de la sociedad dominicana resguardar los valores tradicionales cívicos de familia libres de modas nocivas norteamericanas y basuras portátiles químicas.",
        realSource: {
          lawId: "PROY-LEY-VAPES-RD",
          lawName: "Proyecto de Ley de Prohibición, Regulación y Sanción de Sistemas de Vaporizadores",
          voteOption: "A favor",
          argument: "Respaldaron el veto con el propósito de erradicar del país los contrabandos clandestinos de líquidos de vapeadores no sanitarios.",
          date: "26/05/25"
        }
      },
      alp: {
        score: 1,
        voteOption: "A favor",
        argument: "Favorecemos la prohibición de mercadotecnia dirigida a menores de edad por marcas corporativas extranjeras perversas de nicotina sintética infantil.",
        realSource: {
          lawId: "PROY-LEY-VAPES-RD",
          lawName: "Proyecto de Ley de Prohibición, Regulación y Sanción de Sistemas de Vaporizadores",
          voteOption: "A favor",
          argument: "Insistieron en no penalizar delictivamente al joven consumidor adicto, sino gravar severamente a distribuidores dominicanos y destinar fondos a desintoxicación escolar pública.",
          date: "26/05/25"
        }
      }
    }
  },
  {
    id: 11,
    question: "¿Debería impedirse penalmente la retención física de motores y carros por la DIGESETT en canódromos sin un dictamen previo de un juez de tránsito dominicano?",
    category: "Justicia Vial",
    explanation: "Choferes y motoconchistas catalogan la retención de motores como un secuestro de propiedad privada inconstitucional y negocio oscuro de grúas de cobros arbitrarios irregulares en canódromos.",
    alignments: {
      prm: {
        score: -2,
        voteOption: "En contra",
        argument: "Para erradicar la masacre diaria de accidentes de tránsito en avenidas dominicanas es indispensable dotar a la DIGESETT de poderes reales preventivos de retención.",
        realSource: {
          lawId: "ORDEN-63-17-RET",
          lawName: "Sanciones de Tránsito e Intervención por Infracciones de Manejo Temerario",
          voteOption: "En contra",
          argument: "Sostuvieron que dilatar las incautaciones hasta obtener un dictamen judicial ampara la impunidad vial diaria que llena cementerios.",
          date: "09/04/24"
        }
      },
      pld: {
        score: 2,
        voteOption: "A favor",
        argument: "El Canódromo El Coco y otros recintos dominicanos operan como mafias abusivas y cementerios de chatarra donde se destruye el bien privado de familias dominicanas pobres.",
        realSource: {
          lawId: "ORDEN-63-17-RET",
          lawName: "Sanciones de Tránsito e Intervención por Infracciones de Manejo Temerario",
          voteOption: "A favor",
          argument: "Votaron a favor de acotar el poder confiscatorio de la DIGESETT sancionando administrativamente el cobro clandestino de cobros informales de grúas.",
          date: "09/04/24"
        }
      },
      fp: {
        score: 2,
        voteOption: "A favor",
        argument: "Secuestrar un vehículo de sustento familiar dominicano por simples faltas sin orden judicial expedita viola flagrantemente el derecho al debido proceso de la Constitución Nacional.",
        realSource: {
          lawId: "ORDEN-63-17-RET",
          lawName: "Sanciones de Tránsito e Intervención por Infracciones de Manejo Temerario",
          voteOption: "A favor",
          argument: "Se opusieron radicalmente al acoso del conductor demandando digitalizar fiscalías de tránsito comunitarias en lugar de canódromos de chatarra.",
          date: "09/04/24"
        }
      },
      alp: {
        score: 2,
        voteOption: "A favor",
        argument: "La extorsión sistemática del policía de tránsito dominicano ('peajes de requisas') contra jóvenes motoristas honrados de PedidosYa representa un abuso recaudatorio estatal descarado.",
        realSource: {
          lawId: "ORDEN-63-17-RET",
          lawName: "Sanciones de Tránsito e Intervención por Infracciones de Manejo Temerario",
          voteOption: "A favor",
          argument: "Respaldaron limitar las competencias represivas de la DIGESETT y demandar auditorías independientes del erario adscrito.",
          date: "09/04/24"
        }
      }
    }
  },
  {
    id: 12,
    question: "¿Debería sancionarse la privatización indirecta o concesiones turísticas hoteleras que cierren el libre acceso dominicano peatonal a la arena de las playas públicas?",
    category: "Bienes Públicos",
    explanation: "La legislación dominicana estatuye que las riberas marinas son bienes de dominio público irrenunciables, pero vallas y seguridad hotelera hostigan sistemáticamente al bañista criollo en zonas exclusivas.",
    alignments: {
      prm: {
        score: -1,
        voteOption: "En contra",
        argument: "El turismo corporativo representa la columna de ingresos del país. Es un balance; requerimos otorgar privacidad y seguridad internacional a los hoteles de Bávaro y Las Terrenas.",
        realSource: {
          lawId: "RESOL-TURISMO-RD",
          lawName: "Moción de Alianza e Inversión Preferencial del Sector Turístico Caribeño",
          voteOption: "En contra",
          argument: "Sostuvieron que las concesiones marítimo-terrestres hoteleras dinamizan la infraestructura costera con altos retornos empresariales.",
          date: "14/01/25"
        }
      },
      pld: {
        score: 1,
        voteOption: "A favor",
        argument: "Las playas dominicanas son sagradas. No podemos permitir que los dominicanos se conviertan en excursionistas extranjeros excluidos en su propia tierra nativa.",
        realSource: {
          lawId: "RESOL-TURISMO-RD",
          lawName: "Moción de Alianza e Inversión Preferencial del Sector Turístico Caribeño",
          voteOption: "A favor",
          argument: "Votaron a favor de regular el libre paso dominicano exigiendo que los complejos hosteleros mantengan accesos peatonales públicos idóneos habilitados.",
          date: "14/01/25"
        }
      },
      fp: {
        score: 1,
        voteOption: "A favor",
        argument: "La verja y prohibición hotelera viola la soberanía y la constitución en su art. 15. La costa costera dominicana pertenece con exclusividad al patrimonio soberano dominicano.",
        realSource: {
          lawId: "RESOL-TURISMO-RD",
          lawName: "Moción de Alianza e Inversión Preferencial del Sector Turístico Caribeño",
          voteOption: "A favor",
          argument: "Acusaron las concesiones desreguladas por parte del ministerio de turismo y defendieron el disfrute popular de la arena costera.",
          date: "14/01/25"
        }
      },
      alp: {
        score: 2,
        voteOption: "A favor",
        argument: "Las playas dominicanas están secuestradas por mafias inmobiliarias corporativas y cadenas multinacionales hoteleras que privatizan la arena impunemente ante la docilidad del gobierno.",
        realSource: {
          lawId: "RESOL-TURISMO-RD",
          lawName: "Moción de Alianza e Inversión Preferencial del Sector Turístico Caribeño",
          voteOption: "A favor",
          argument: "Fueron redactores de la resolución penal de derribo de verjas ilegales turísticas instaladas en playas comunes de Las Terrenas e Cabarete.",
          date: "14/01/25"
        }
      }
    }
  },
  {
    id: 13,
    question: "¿Debería el Ministerio de Industria y Comercio mantener las partidas estatales millonarias de subsidio a los combustibles para congelar artificialmente los precios semanales?",
    category: "Subsidios de Energía",
    explanation: "Se argumenta que mitiga el riesgo de estallido social por encarecimiento veloz del transporte, pasajes y alimentos de canasta básica, contra críticos que piden invertir esos fondos en saneamiento hídrico.",
    alignments: {
      prm: {
        score: 2,
        voteOption: "A favor",
        argument: "Decretar la desregulación total de la gasolina y el gasoil acarrearía un aumento devastador e inflacionario inmediato de los precios del pasaje popular dominicano.",
        realSource: {
          lawId: "LEY-COMBUS-RD",
          lawName: "Asignación Presupuestaria Extra al Subsidio Estatal de Hidrocarburos",
          voteOption: "A favor",
          argument: "Establecieron un cordón semanal de miles de millones de pesos amortiguadores del barril para evitar huelgas de choferes locales del CONATRA.",
          date: "11/03/25"
        }
      },
      pld: {
        score: 2,
        voteOption: "A favor",
        argument: "Es preciso sostener los subsidios al gasoil y gasolina dominicanos, pero exigimos de raíz revisar la leonina Ley de Hidrocarburos dominicana para transparentar márgenes distributivos.",
        realSource: {
          lawId: "LEY-COMBUS-RD",
          lawName: "Asignación Presupuestaria Extra al Subsidio Estatal de Hidrocarburos",
          voteOption: "A favor",
          argument: "Acompañaron la votación afirmativa reclamando la congelación de los transportes escolares públicos de las periferias dominicanas.",
          date: "11/03/25"
        }
      },
      fp: {
        score: 1,
        voteOption: "A favor",
        argument: "El aumento semanal decretado de los viernes genera angustia cívica. Avalamos el amortiguador estatal pero el ministro debe transparentar y desglosar con veracidad las tasas aduanales.",
        realSource: {
          lawId: "LEY-COMBUS-RD",
          lawName: "Asignación Presupuestaria Extra al Subsidio Estatal de Hidrocarburos",
          voteOption: "A favor",
          argument: "Votaron a favor de las exenciones temporales de fomento al gas propano usado por amas de casa humildes.",
          date: "11/03/25"
        }
      },
      alp: {
        score: -2,
        voteOption: "En contra",
        argument: "Subsidiar ciegamente los combustibles fósiles es regalar dinero a importadores petroleros corporativos para contaminar. Esos miles de millones deben usarse para electrificar trenes y guaguas mineras gratuitas.",
        realSource: {
          lawId: "LEY-COMBUS-RD",
          lawName: "Asignación Presupuestaria Extra al Subsidio Estatal de Hidrocarburos",
          voteOption: "En contra",
          argument: "Rechazaron mantener partidas estériles petroleras y abogaron por desgravaciones fiscales exclusivas al coche eléctrico popular joven dominicano.",
          date: "11/03/25"
        }
      }
    }
  },
  {
    id: 14,
    question: "¿Debería el Congreso dominicano desestimar el cobro arancelario por el uso de pozos de agua subterránea agrícolas familiares en el Proyecto de Ley de Agua?",
    category: "Ley de Aguas de RD",
    explanation: "El proyecto de ley en comisiones del Senado busca regular la escasez del recurso cobrando tasas de uso a cisternas y pozos, lo que opositores califican de privatización indirecta del agua potable.",
    alignments: {
      prm: {
        score: -1,
        voteOption: "En contra",
        argument: "Se requiere ordenar la extracción desmedida y caótica de aguas subterráneas por constructoras de torres de lujo dominicanas e ingenios agroindustriales desregulados.",
        realSource: {
          lawId: "LEY-AGUA-RD-25",
          lawName: "Proyecto de Ley General de Aguas de la República Dominicana",
          voteOption: "En contra",
          argument: "Propusieron tasar de manera progresiva las extracciones masivas de agua de subsuelo en Santo Domingo para evitar sequías de acuíferos urbanos dominicanos.",
          date: "17/05/25"
        }
      },
      pld: {
        score: 2,
        voteOption: "A favor",
        argument: "Gravar el pozo del agricultor campesino dominicano humilde es abusivo y criminalizarlos por suplir de agua su rancho ante la ineficiencia de la CAASD de proveer acueductos.",
        realSource: {
          lawId: "LEY-AGUA-RD-25",
          lawName: "Proyecto de Ley General de Aguas de la República Dominicana",
          voteOption: "A favor",
          argument: "Bloquearon los acápites impositivos a pozos familiares aduciendo que el agua potable del subsuelo representa la supervivencia en los campos agrícolas.",
          date: "17/05/25"
        }
      },
      fp: {
        score: 2,
        voteOption: "A favor",
        argument: "La Ley de Agua en comisión presenta intenciones solapadas de declarar el precioso líquido como un 'bien privatizable económico' de libre mercado del INDRHI dominicano.",
        realSource: {
          lawId: "LEY-AGUA-RD-25",
          lawName: "Proyecto de Ley General de Aguas de la República Dominicana",
          voteOption: "A favor",
          argument: "Votaron vehementemente en contra de tasar el uso de pozos de comunidades rurales sin previa provisión de servicios públicos estatales.",
          date: "17/10/24"
        }
      },
      alp: {
        score: 2,
        voteOption: "A favor",
        argument: "El gobierno del PRM busca allanarle el camino a embotelladoras corporativas de refrescos y mineras transnacionales para acaparar y mercantilizar costosas cuencas hídricas del pueblo.",
        realSource: {
          lawId: "LEY-AGUA-RD-25",
          lawName: "Proyecto de Ley General de Aguas de la República Dominicana",
          voteOption: "A favor",
          argument: "Defendieron catalogar el suministro básico de pozos y acuíferos familiares como derecho constitucional libre, gratuito e inalienable.",
          date: "17/05/25"
        }
      }
    }
  },
  {
    id: 15,
    question: "¿Debería el MINERD instaurar de forma obligatoria en la educación de República Dominicana una materia escolar de Educación Sexual Científica?",
    category: "Educación Pública",
    explanation: "Feministas culpan de las escandalosas tasas nacionales de embarazo precoz de niñas dominicanas a la falta de información empírica formal, frente a sectores tradicionales dominicanos pro-familia.",
    alignments: {
      prm: {
        score: -1,
        voteOption: "En contra",
        argument: "Prevalece respetar la prudencia comunitaria y no desatar fricciones ideológicas desgastantes con la mesa pastoral evangélica dominicana e iglesias católicas locales dominicanas.",
        realSource: {
          lawId: "ORDENANZA-MINERD-02",
          lawName: "Diseño del Currículo Integral de Formación en Valores Estudiantiles",
          voteOption: "En contra",
          argument: "Evitaron someter de forma imperativa la perspectiva de género y contención sexual laica laica en los libros de texto aprobados del MINERD.",
          date: "04/09/25"
        }
      },
      pld: {
        score: -1,
        voteOption: "En contra",
        argument: "Entendemos la urgencia de evitar embarazos, pero impartir contenidos corporales avanzados desborda la madurez de los alumnos dominicanos del nivel primario.",
        realSource: {
          lawId: "ORDENANZA-MINERD-02",
          lawName: "Diseño del Currículo Integral de Formación en Valores Estudiantiles",
          voteOption: "En contra",
          argument: "Se inclinaron a favor de delegar planes sexuales preventivos a la discreción moral de los hogares tradicionales locales dominicanos.",
          date: "04/09/25"
        }
      },
      fp: {
        score: -2,
        voteOption: "En contra",
        argument: "Este plan escolar persigue instaurar doctrinas foráneas destructivas que deforman la mente de la niñez e irrespetan la patria potestad cívica de los padres dominicanos.",
        realSource: {
          lawId: "ORDENANZA-MINERD-02",
          lawName: "Diseño del Currículo Integral de Formación en Valores Estudiantiles",
          voteOption: "En contra",
          argument: "Denunciaron la penetración velada de 'agendas globales' extranjeras desestabilizadoras de la constitución tradicional dominicana.",
          date: "04/09/25"
        }
      },
      alp: {
        score: 2,
        voteOption: "A favor",
        argument: "República Dominicana exhibe vergonzozas tasas de niñas unidas tempranamente y preñadas por adultos impunes al amparo e insensibilidad eclesiástica nacional.",
        realSource: {
          lawId: "ORDENANZA-MINERD-02",
          lawName: "Diseño del Currículo Integral de Formación en Valores Estudiantiles",
          voteOption: "A favor",
          argument: "Promovieron activamente planes científicos, laicos, integrales de educación sexual en el congreso en defensa de niñas de escasos recursos dominicanos.",
          date: "04/09/25"
        }
      }
    }
  },
  {
    id: 16,
    question: "¿Deberían quitarse o rebajarse drásticamente las Cuotas de Juventud (10%) y Género (40%) de la Ley de Partidos Políticos para abaratar primarias?",
    category: "Representación Electoral",
    explanation: "Estructuras de cacicazgo local dominicano argumentan que exige un arrastre forzado artificial sin liderazgos reales costoso, mientras jóvenes claman contra el monopolio eterno de ancianos dominicanos herederos.",
    alignments: {
      prm: {
        score: 1,
        voteOption: "A favor",
        argument: "Dar flexibilidad pragmática territorial facilita escoger candidaturas de arraigo real local dinámico en municipios átonos.",
        realSource: {
          lawId: "MOD-LEY-33-18",
          lawName: "Proyecto de Enmienda a la Ley 33-18 de Agrupaciones Políticas",
          voteOption: "A favor",
          argument: "Respaldaron la simplificación de cuotas rígidas para evitar vacantes electorales desiertas de postulantes técnicos jóvenes en provincias lejanas de la frontera.",
          date: "14/08/24"
        }
      },
      pld: {
        score: 1,
        voteOption: "A favor",
        argument: "La representación debe nutrirse de asambleas meritocráticas libres y populares, no de imposiciones rígidas artificiales de porcentajes estatales.",
        realSource: {
          lawId: "MOD-LEY-33-18",
          lawName: "Proyecto de Enmienda a la Ley 33-18 de Agrupaciones Políticas",
          voteOption: "A favor",
          argument: "Sostuvieron que las cuotas rígidas entorpecen la autonomía territorial partidaria que evalúa liderazgos consolidados reales.",
          date: "14/08/24"
        }
      },
      fp: {
        score: 1,
        voteOption: "A favor",
        argument: "Exigir cuotas de género rígidas de manera artificial encarece las primarias territoriales de partidos y puede marginar capacidades de arrastre verdaderas.",
        realSource: {
          lawId: "MOD-LEY-33-18",
          lawName: "Proyecto de Enmienda a la Ley 33-18 de Agrupaciones Políticas",
          voteOption: "A favor",
          argument: "Su bancada acompañó el proyecto de simplificación tributaria electoral alegando equidad de arrastre real dominicano.",
          date: "14/08/24"
        }
      },
      alp: {
        score: -2,
        voteOption: "En contra",
        argument: "Es un atropello machista retrógrado ideológico impulsado por caciques dinosaurios tradicionales dominicanos para sepultar el relevo honesto institucional de jóvenes independientes.",
        realSource: {
          lawId: "MOD-LEY-33-18",
          lawName: "Proyecto de Enmienda a la Ley 33-18 de Agrupaciones Políticas",
          voteOption: "En contra",
          argument: "Rechazaron la modificación radicando recursos en la JCE por atentar contra los compromisos internacionales de paridad de género juvenil de la isla.",
          date: "14/08/24"
        }
      }
    }
  },
  {
    id: 17,
    question: "¿Debería sancionarse fuertemente con multas severas a supermercados y grandes hoteles 'Todo Incluido' dominicanos que destruyan o desechen comida potable sobrante?",
    category: "Residues y Desperdicio",
    explanation: "Mientras miles padecen desnutrición en asentamientos marginados y bateyes dominicanos, hoteles de fiesta del este botan toneladas diarias de restos de buffets suntuosos.",
    alignments: {
      prm: {
        score: -1,
        voteOption: "En contra",
        argument: "Estatalizar la donación de hoteles bajo coerción expone a marcas a litigios judiciales complejos por mala refrigeración de alimentos dominicanos.",
        realSource: {
          lawId: "PROY-DESPERDICIO-ZERO",
          lawName: "Proyecto de Ley de Reducción de Pérdidas y Desperdicio Alimenticio Dominicano",
          voteOption: "En contra",
          argument: "Rechazaron penas coercitivas excesivas a corporaciones, prefiriendo incentivos honorables fiscales en compras de alimentos nacionales.",
          date: "04/06/25"
        }
      },
      pld: {
        score: 2,
        voteOption: "A favor",
        argument: "Reclamar excedentes para robustecer los comedores económicos del país representa un salvamento caritativo táctico indispensable contra la miseria extrema.",
        realSource: {
          lawId: "PROY-DESPERDICIO-ZERO",
          lawName: "Proyecto de Ley de Reducción de Pérdidas y Desperdicio Alimenticio Dominicano",
          voteOption: "A favor",
          argument: "Respaldaron el proyecto postulando que los grandes hoteles Todo Incluido de Punta Cana deben cooperar con la red de mitigación de hambre.",
          date: "04/06/25"
        }
      },
      fp: {
        score: 2,
        voteOption: "A favor",
        argument: "Botar comida apta para consumo dominicano atenta contra el sentido moral cristiano de caridad. Debemos habilitar red solidaria con ONGs.",
        realSource: {
          lawId: "PROY-DESPERDICIO-ZERO",
          lawName: "Proyecto de Ley de Reducción de Pérdidas y Desperdicio Alimenticio Dominicano",
          voteOption: "A favor",
          argument: "Sostuvieron de forma clara la conveniencia de encauzar donaciones directas a parroquias locales y fundaciones dominicanas.",
          date: "04/06/25"
        }
      },
      alp: {
        score: 2,
        voteOption: "A favor",
        argument: "En una nación con extrema desigualdad social caribeña, destruir comida consumible para mantener altos márgenes de precio corporativos hoteleros representa un atropello inmoral imperdonable.",
        realSource: {
          lawId: "PROY-DESPERDICIO-ZERO",
          lawName: "Proyecto de Ley de Reducción de Pérdidas y Desperdicio Alimenticio Dominicano",
          voteOption: "A favor",
          argument: "Peticionaron sanciones penales progresivas drásticas e inspecciones sorpresivas de depósitos de desperdicios en hipermercados corporativos dominicanos.",
          date: "04/06/25"
        }
      }
    }
  },
  {
    id: 18,
    question: "¿Debería la Junta Central Electoral (JCE) cancelar definitivamente el financiamiento público a partidos políticos dominicanos en años no electorales para ahorrar fondos públicos?",
    category: "Gasto Político",
    explanation: "Opositores alegan que cancelarlo asfixia las operaciones básicas de oposición democrática y propicia que campañas recurran a lavado de dinero del narcotráfico lavado, contra analistas que censuran el parasitismo.",
    alignments: {
      prm: {
        score: -2,
        voteOption: "En contra",
        argument: "Frenar la dotación mínima del erario a partidos arriesga colapsar la seguridad interna de candidaturas abriendo paso a dineros oscuros sospechosos del narcotráfico dominicano.",
        realSource: {
          lawId: "LEY-15-19-MOD",
          lawName: "Resolución de Reducción de Partidas Fiscales a Partidos de la JCE",
          voteOption: "En contra",
          argument: "Negaron de plano la moción sosteniendo que el financiamiento estatal garantiza el equilibrio de la competencia partidaria justa caribeña.",
          date: "14/03/24"
        }
      },
      pld: {
        score: -2,
        voteOption: "En contra",
        argument: "Cancelar la partida fiscal en años ordinarios busca asfixiar de forma financiera a la oposición democrática dominicana para entronizar el monopolio gubernamental.",
        realSource: {
          lawId: "LEY-15-19-MOD",
          lawName: "Resolución de Reducción de Partidas Fiscales a Partidos de la JCE",
          voteOption: "En contra",
          argument: "Denunciaron la intención como un atentado velado del gobierno central para mermar el derecho opositor de fiscalización comunitaria.",
          date: "14/03/24"
        }
      },
      fp: {
        score: -2,
        voteOption: "En contra",
        argument: "Representa un quiebre para los de por sí mermados presupuestos organizativos. Limitar la dotación democrática socava la descentralización institucional republicana de la nación.",
        realSource: {
          lawId: "LEY-15-19-MOD",
          lawName: "Resolución de Reducción de Partidas Fiscales a Partidos de la JCE",
          voteOption: "En contra",
          argument: "Votaron negativamente insistiendo en que la financiación pública dominicana representa una vacuna de transparencia integral partidaria.",
          date: "14/03/24"
        }
      },
      alp: {
        score: 2,
        voteOption: "A favor",
        argument: "La partidocracia tradicional dominicana opera como una corporación parasitaria que devora miles de millones que el pueblo dominicano paga de ITBIS semanal. Financiarse éticamente.",
        realSource: {
          lawId: "LEY-15-19-MOD",
          lawName: "Resolución de Reducción de Partidas Fiscales a Partidos de la JCE",
          voteOption: "A favor",
          argument: "Abogaron férreamente por recortar un 70% de fondos estatales parasitarios a partidos instando a cuotas directas únicamente voluntarias de militantes.",
          date: "14/03/24"
        }
      }
    }
  },
  {
    id: 19,
    question: "¿Debería el MINERD destinar fondos públicos millonarios a licenciar softwares de Inteligencia Artificial para automatizar la corrección escolar dominicana?",
    category: "Innovación Tecnológica",
    explanation: "Aficionados tecnológicos proclaman erradicar el rezago histórico de República Dominicana en pruebas PISA internacionales, mientras docentes reclaman aumentar plantas laborables humanas.",
    alignments: {
      prm: {
        score: 2,
        voteOption: "A favor",
        argument: "Las metodologías analíticas algorítmicas liberan tiempo administrativo docente dominicano facilitando tutorías focalizadas necesarias.",
        realSource: {
          lawId: "PLAN-IA-MINERD",
          lawName: "Directiva de Integración Algorítmica y Tecnología Pedagógica Escolar",
          voteOption: "A favor",
          argument: "Acompañaron licitaciones piloto de IA educativa escolar alegando la ineludible transición tecnológica mundial.",
          date: "25/11/25"
        }
      },
      pld: {
        score: -1,
        voteOption: "En contra",
        argument: "Tememos que se utilicen suntuosos contratos cibernéticos de asesores extranjeros para drenar la valiosa partida constitucional protegida del 4% para educación dominicana.",
        realSource: {
          lawId: "PLAN-IA-MINERD",
          lawName: "Directiva de Integración Algorítmica y Tecnología Pedagógica Escolar",
          voteOption: "En contra",
          argument: "Reclamaron que los fondos del 4% se mantengan concentrados en proveer desayuno escolar nutritivo y acondicionamiento de aulas sin abanicos.",
          date: "25/11/25"
        }
      },
      fp: {
        score: -1,
        voteOption: "En contra",
        argument: "Someter la pedagogía nacional de la niñez dominicana a algoritmos importados deshumaniza las aulas dominicanas primarias. Los profesores merecen capacitación humana previa.",
        realSource: {
          lawId: "PLAN-IA-MINERD",
          lawName: "Directiva de Integración Algorítmica y Tecnología Pedagógica Escolar",
          voteOption: "En contra",
          argument: "Cuestionaron depender de plataformas oligárquicas norteamericanas de software privativo en perjuicio del erario nacional.",
          date: "25/11/25"
        }
      },
      alp: {
        score: 1,
        voteOption: "A favor",
        argument: "Favorecemos incorporar softwares únicamente si son de código abierto dominicano y soberano, erradicando contratos leoninos opacos de licencias transnacionales corporativas.",
        realSource: {
          lawId: "PLAN-IA-MINERD",
          lawName: "Directiva de Integración Algorítmica y Tecnología Pedagógica Escolar",
          voteOption: "A favor",
          argument: "Votaron a favor condicionándolo estrictamente a auditorías de algoritmos libres de sesgos raciales discriminatorios caribeños.",
          date: "25/11/25"
        }
      }
    }
  },
  {
    id: 20,
    question: "¿Debería ampliarse el patrullaje militar mixto en barrios dominicanos incorporando requisas corporales armadas de sospechosos sin identificación visible?",
    category: "Seguridad Ciudadana",
    explanation: "El plan por cuadrantes de la Policía Nacional dominicana busca reducir atracos callejeros armados directos, pero activistas alertan de abusos, discriminación racial y 'redadas de peajes' delictivas en callejones.",
    alignments: {
      prm: {
        score: 2,
        voteOption: "A favor",
        argument: "Garantizar calles seguras exige orden, firmeza de patrullas mixtas y desmantelar con presencia de fuerzas especiales los focos delictivos enquistados de pandillas.",
        realSource: {
          lawId: "RESO-PATRULLAJE-MIXTO",
          lawName: "Plan de Pacificación por Cuadrantes Policiales Militares de Santo Domingo",
          voteOption: "A favor",
          argument: "Defendieron y financiaron con holgura los operativos conjuntos para devolver la paz de convivencia residencial cívica del dominicano.",
          date: "14/09/25"
        }
      },
      pld: {
        score: -2,
        voteOption: "En contra",
        argument: "La milicia armada comete atropellos inaceptables contra jóvenes trabajadores de barrios humildes por su tono de piel o vestimenta, victimizándolos doblemente.",
        realSource: {
          lawId: "RESO-PATRULLAJE-MIXTO",
          lawName: "Plan de Pacificación por Cuadrantes Policiales Militares de Santo Domingo",
          voteOption: "En contra",
          argument: "Lanzaron fuertes cuestionamientos al retroceso cívico de controles paramilitares improvisados en las vías públicas dominicanas.",
          date: "14/09/25"
        }
      },
      fp: {
        score: -2,
        voteOption: "En contra",
        argument: "Frenar la delincuencia se logra con labor de inteligencia científica eficaz y depuración delictiva policial dominicana, no amedrentando el libre tránsito del dominicano.",
        realSource: {
          lawId: "RESO-PATRULLAJE-MIXTO",
          lawName: "Plan de Pacificación por Cuadrantes Policiales Militares de Santo Domingo",
          voteOption: "En contra",
          argument: "Votaron radicalmente en contra apuntando a graves violaciones de los derechos humanos constitucionales elementales del disidente.",
          date: "14/09/25"
        }
      },
      alp: {
        score: -2,
        voteOption: "En contra",
        argument: "Las redadas mixtas en barrios vulnerables representan una farsa punitiva corporativa corrupta para camuflar el contubernio e impunidad de los altos capos policiales delictivos dominicanos.",
        realSource: {
          lawId: "RESO-PATRULLAJE-MIXTO",
          lawName: "Plan de Pacificación por Cuadrantes Policiales Militares de Santo Domingo",
          voteOption: "En contra",
          argument: "Copromovieron peticiones de amparo vecinal de la juventud ante hostigamientos policiales reclamando reformar integralmente la policía dominicana de raíz.",
          date: "14/09/25"
        }
      }
    }
  }
];
