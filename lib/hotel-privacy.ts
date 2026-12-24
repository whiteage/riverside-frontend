import type { Locale } from './locales';

export type HotelPolicy = {
  title: string;
  intro: string;
  sections: { title: string; body: string }[];
};

// The Russian transcript follows the original hotel policy dated 10 July 2025.
// Store each translated section as a single editable field with one paragraph per line.
export const hotelPolicies: Record<Locale, HotelPolicy> = {
  ru: {
    title: 'Политика конфиденциальности',
    intro: [
      'г. Калининград 10 июля 2025 г.',
      'Настоящая Политика конфиденциальности (далее — Политика) действует в отношении всей информации, которую ООО Отель "Риверсайд" (ИНН 3906313350 ОГРН 1133926049179) далее - Оператор, может получить о Пользователе во время использования веб-сайта https://riverside-relax.ru/ (далее - Сайт), за исключением раздела https://riverside-relax.ru/river-beach/.',
      'Использование указанного Сайта означает безоговорочное согласие Пользователя с настоящей Политикой и указанными в ней условиями обработки собираемых данных. В случае несогласия с условиями настоящей Политики Пользователь должен немедленно прекратить использование Сайта.',
    ].join('\n'),
    sections: [
      {
        title: '1. Информация Пользователя',
        body: [
          '1.1. В рамках настоящей Политики под информацией Пользователя понимаются:',
          '1.1.1. информация, которую Пользователь предоставляет о себе самостоятельно в процессе использования Сайта, в том числе персональные данные (имя и контактный номер телефона, адрес электронной почты);',
          '1.1.2. данные, которые собираются автоматически в процессе использования Сайта, в том числе IP-адрес, информация из cookies, информация о браузере Пользователя, время доступа, адрес запрашиваемой страницы, реферер (адрес предыдущей страницы).',
          '1.2. Оператор не проверяет достоверность предоставленной Пользователем информации и не осуществляют контроль за его дееспособностью. Оператор исходит из того, что Пользователь предоставляет достоверную и достаточную информацию, необходимую в процессе использования Сайта, а также имеет право на предоставление такой информации.',
        ].join('\n'),
      },
      {
        title: '2. Цели сбора и обработки информации',
        body: [
          '2.1. Оператор собирает и хранит только ту информацию, которая необходима для предоставления для исполнения соглашений и договоров с Пользователем.',
          '2.2. Информацию Пользователя Оператор может использовать в следующих целях:',
          '2.2.1. идентификация стороны в рамках соглашений и договоров с Оператором;',
          '2.2.2. предоставление Пользователю персонализированных услуг;',
          '2.2.3. связь с Пользователем, в том числе направление уведомлений, запросов и информации, а также обработка запросов и заявок от Пользователя;',
          '2.2.4. предоставления Пользователю эффективной клиентской и технической поддержки при возникновении проблем, связанных с использованием Сайта.',
          '2.2.5. улучшение качества сайта, удобства его использования, разработка новых сервисов и услуг;',
          '2.2.6. определения места нахождения Пользователя для обеспечения безопасности, предотвращения мошенничества;',
          '2.2.7. предоставления Пользователю с его согласия, обновлений продукции, специальных предложений, информации о ценах, новостной рассылки и иных сведений от имени Сайта или от имени партнеров Сайта;',
          '2.2.8. осуществления рекламной деятельности с согласия Пользователя;',
          '2.2.9. предоставления доступа Пользователю на сайты или сервисы партнеров Сайта с целью получения продуктов, обновлений и услуг.',
        ].join('\n'),
      },
      {
        title: '3. Условия обработки информации и её передачи третьим лицам',
        body: [
          '3.1. Оператор хранит информацию Пользователей в соответствии с внутренними регламентами.',
          '3.2. В отношении информации Пользователя сохраняется ее конфиденциальность, кроме случаев, предусмотренных действующим законодательством, или случаев, когда Пользователь сделал указанную информацию общедоступной.',
          '3.3. Оператор вправе передать информацию Пользователя третьим лицам в следующих случаях:',
          '3.3.1. пользователь выразил свое согласие на такие действия;',
          '3.3.2. передача необходима в рамках оказания Пользователю определенных услуг;',
          '3.3.3. передача предусмотрена законодательством Российской Федерации.',
          '3.4. При обработке персональных данных Пользователей Оператор руководствуется Федеральным законом № 152-ФЗ «О персональных данных».',
        ].join('\n'),
      },
      {
        title: '4. Изменение Пользователем информации',
        body: '4.1. Пользователь может в любой момент изменить (обновить, дополнить) предоставленную им информацию или её часть, а также запросить удаление представленной им информации посредством электронного письма, направленного на адрес электронной почты Оператора sales@riverside-relax.ru.',
      },
      {
        title: '5. Меры безопасности',
        body: '5.1. Оператор принимает необходимые и достаточные организационные и технические меры для защиты информации Пользователя от неправомерного или случайного доступа, уничтожения, изменения, блокирования, копирования, распространения, а также от иных неправомерных действий с ней третьих лиц.',
      },
      {
        title: '6. Заключительные положения',
        body: [
          '6.1. Оператор имеет право вносить изменения в настоящую Политику конфиденциальности. Новая редакция Политики вступает в силу с момента ее размещения, если иное не предусмотрено новой редакцией Политики. Действующая редакция Политики конфиденциальности всегда находится на Сайте по адресу: https://riverside-relax.ru/pravovaya-informacziya/ .',
          '6.2. К настоящей Политике и отношениям между Пользователем и Оператором, возникающим в связи с применением Политики, подлежит применению право Российской Федерации.',
          '6.3. Все предложения или вопросы по настоящей Политике конфиденциальности следует сообщать на почту sales@riverside-relax.ru.',
        ].join('\n'),
      },
    ],
  },
  en: {
    title: 'Privacy policy',
    intro: [
      'Kaliningrad, 10 July 2025',
      'This Privacy Policy (the “Policy”) applies to all information that RiverSide Hotel LLC (taxpayer identification number 3906313350, primary state registration number 1133926049179), referred to below as the “Operator”, may obtain about a user (the “User”) while they use https://riverside-relax.ru/ (the “Website”), excluding the section at https://riverside-relax.ru/river-beach/.',
      'By using the Website, the User unconditionally accepts this Policy and the terms it sets out for processing the data collected. If the User disagrees with these terms, they must stop using the Website immediately.',
    ].join('\n'),
    sections: [
      {
        title: '1. User information',
        body: [
          '1.1. For the purposes of this Policy, User information includes the following.',
          '1.1.1. Information the User provides about themselves when using the Website, including personal data (name, contact telephone number and email address).',
          '1.1.2. Data collected automatically when the User visits the Website, including their IP address, information from cookies, browser information, access time, the address of the requested page and the referrer (the address of the previous page).',
          '1.2. The Operator does not verify the accuracy of the information the User provides or check the User’s legal capacity. The Operator assumes that the User provides accurate and sufficient information as required to use the Website and is entitled to provide it.',
        ].join('\n'),
      },
      {
        title: '2. Purposes of collecting and processing information',
        body: [
          '2.1. The Operator collects and stores only the information necessary to fulfil agreements and contracts with the User.',
          '2.2. The Operator may use User information for the following purposes.',
          '2.2.1. Identifying the party to agreements and contracts with the Operator.',
          '2.2.2. Providing personalised services to the User.',
          '2.2.3. Communicating with the User, including sending notices, requests and information, and processing the User’s enquiries and applications.',
          '2.2.4. Providing effective customer and technical support if the User encounters problems using the Website.',
          '2.2.5. Improving the quality and usability of the Website and developing new services and features.',
          '2.2.6. Determining the User’s location for security and fraud prevention.',
          '2.2.7. With the User’s consent, providing product updates, special offers, pricing information, newsletters and other information on behalf of the Website or its partners.',
          '2.2.8. Conducting advertising activities with the User’s consent.',
          '2.2.9. Giving the User access to the websites or services of the Website’s partners to obtain products, updates and services.',
        ].join('\n'),
      },
      {
        title: '3. Processing information and disclosing it to third parties',
        body: [
          '3.1. The Operator stores User information in accordance with its internal procedures.',
          '3.2. The Operator keeps User information confidential unless applicable law provides otherwise or the User has made the information public.',
          '3.3. The Operator may disclose User information to third parties in the following circumstances.',
          '3.3.1. The User has consented to the disclosure.',
          '3.3.2. Disclosure is necessary to provide specific services to the User.',
          '3.3.3. The laws of the Russian Federation provide for the disclosure.',
          '3.4. When processing Users’ personal data, the Operator follows Federal Law No. 152-FZ “On Personal Data”.',
        ].join('\n'),
      },
      {
        title: '4. Updating User information',
        body: '4.1. At any time, the User may change, update or supplement all or part of the information they have provided, or request its deletion, by emailing the Operator at sales@riverside-relax.ru.',
      },
      {
        title: '5. Security measures',
        body: '5.1. The Operator takes necessary and sufficient organisational and technical measures to protect User information against unlawful or accidental access, destruction, alteration, blocking, copying, dissemination and other unlawful actions by third parties.',
      },
      {
        title: '6. Final provisions',
        body: [
          '6.1. The Operator may amend this Privacy Policy. A new version takes effect when posted, unless it specifies otherwise. The current version of the Privacy Policy is always available at https://riverside-relax.ru/pravovaya-informacziya/.',
          '6.2. The laws of the Russian Federation govern this Policy and the relationship between the User and the Operator arising from its application.',
          '6.3. Please send any suggestions or questions about this Privacy Policy to sales@riverside-relax.ru.',
        ].join('\n'),
      },
    ],
  },
  de: {
    title: 'Datenschutzerklärung',
    intro: [
      'Kaliningrad, 10. Juli 2025',
      'Diese Datenschutzerklärung gilt für alle Informationen, die die Gesellschaft mit beschränkter Haftung Hotel „RiverSide“ (Steuernummer 3906313350, staatliche Hauptregistrierungsnummer 1133926049179), nachfolgend „Betreiber“, über den Nutzer bei der Nutzung der Website https://riverside-relax.ru/ (nachfolgend „Website“) erhalten kann. Ausgenommen ist der Bereich https://riverside-relax.ru/river-beach/.',
      'Mit der Nutzung der Website stimmt der Nutzer dieser Datenschutzerklärung und den darin festgelegten Bedingungen für die Verarbeitung der erhobenen Daten vorbehaltlos zu. Ist der Nutzer mit diesen Bedingungen nicht einverstanden, muss er die Nutzung der Website unverzüglich einstellen.',
    ].join('\n'),
    sections: [
      {
        title: '1. Informationen über den Nutzer',
        body: [
          '1.1. Als Informationen über den Nutzer gelten im Sinne dieser Datenschutzerklärung die folgenden Angaben.',
          '1.1.1. Angaben, die der Nutzer bei der Nutzung der Website selbst über sich macht, einschließlich personenbezogener Daten (Name, Telefonnummer und E-Mail-Adresse).',
          '1.1.2. Daten, die bei der Nutzung der Website automatisch erhoben werden, darunter die IP-Adresse, Informationen aus Cookies, Angaben zum Browser des Nutzers, der Zugriffszeitpunkt, die Adresse der angeforderten Seite und der Referrer (Adresse der zuvor besuchten Seite).',
          '1.2. Der Betreiber prüft weder die Richtigkeit der Angaben des Nutzers noch dessen Geschäftsfähigkeit. Der Betreiber geht davon aus, dass der Nutzer die für die Nutzung der Website erforderlichen Angaben richtig und in ausreichendem Umfang macht und dazu berechtigt ist.',
        ].join('\n'),
      },
      {
        title: '2. Zwecke der Erhebung und Verarbeitung von Informationen',
        body: [
          '2.1. Der Betreiber erhebt und speichert nur die Informationen, die zur Erfüllung von Vereinbarungen und Verträgen mit dem Nutzer erforderlich sind.',
          '2.2. Der Betreiber darf die Informationen über den Nutzer für die folgenden Zwecke verwenden.',
          '2.2.1. Identifizierung des Vertragspartners im Rahmen von Vereinbarungen und Verträgen mit dem Betreiber.',
          '2.2.2. Bereitstellung personalisierter Dienste für den Nutzer.',
          '2.2.3. Kommunikation mit dem Nutzer, einschließlich des Versands von Mitteilungen, Anfragen und Informationen sowie der Bearbeitung von Anfragen und Anträgen des Nutzers.',
          '2.2.4. Wirksame Kundenbetreuung und technische Unterstützung bei Problemen mit der Nutzung der Website.',
          '2.2.5. Verbesserung der Qualität und Benutzerfreundlichkeit der Website sowie Entwicklung neuer Dienste und Leistungen.',
          '2.2.6. Ermittlung des Standorts des Nutzers zur Gewährleistung der Sicherheit und zur Betrugsprävention.',
          '2.2.7. Übermittlung von Produktaktualisierungen, Sonderangeboten, Preisinformationen, Newslettern und weiteren Informationen im Namen der Website oder ihrer Partner mit Einwilligung des Nutzers.',
          '2.2.8. Durchführung von Werbemaßnahmen mit Einwilligung des Nutzers.',
          '2.2.9. Zugang zu Websites oder Diensten der Partner der Website, damit der Nutzer Produkte, Aktualisierungen und Dienstleistungen beziehen kann.',
        ].join('\n'),
      },
      {
        title: '3. Bedingungen für die Verarbeitung und Weitergabe von Informationen an Dritte',
        body: [
          '3.1. Der Betreiber speichert Informationen über die Nutzer gemäß seinen internen Vorschriften.',
          '3.2. Informationen über den Nutzer werden vertraulich behandelt, außer wenn das geltende Recht etwas anderes vorsieht oder der Nutzer die betreffenden Informationen öffentlich zugänglich gemacht hat.',
          '3.3. Der Betreiber darf Informationen über den Nutzer in den folgenden Fällen an Dritte weitergeben.',
          '3.3.1. Der Nutzer hat der Weitergabe zugestimmt.',
          '3.3.2. Die Weitergabe ist erforderlich, um dem Nutzer bestimmte Leistungen zu erbringen.',
          '3.3.3. Die Gesetzgebung der Russischen Föderation sieht die Weitergabe vor.',
          '3.4. Bei der Verarbeitung personenbezogener Daten der Nutzer richtet sich der Betreiber nach dem Föderalen Gesetz Nr. 152-FZ „Über personenbezogene Daten“.',
        ].join('\n'),
      },
      {
        title: '4. Änderung von Informationen durch den Nutzer',
        body: '4.1. Der Nutzer kann die von ihm bereitgestellten Informationen jederzeit ganz oder teilweise ändern, aktualisieren oder ergänzen sowie deren Löschung beantragen. Dazu sendet er eine E-Mail an den Betreiber unter sales@riverside-relax.ru.',
      },
      {
        title: '5. Sicherheitsmaßnahmen',
        body: '5.1. Der Betreiber trifft die erforderlichen und ausreichenden organisatorischen und technischen Maßnahmen, um Informationen über den Nutzer vor unrechtmäßigem oder versehentlichem Zugriff, Vernichtung, Änderung, Sperrung, Vervielfältigung, Verbreitung sowie vor sonstigen rechtswidrigen Handlungen Dritter zu schützen.',
      },
      {
        title: '6. Schlussbestimmungen',
        body: [
          '6.1. Der Betreiber ist berechtigt, diese Datenschutzerklärung zu ändern. Eine neue Fassung tritt mit ihrer Veröffentlichung in Kraft, sofern sie nichts anderes vorsieht. Die aktuelle Fassung ist stets unter https://riverside-relax.ru/pravovaya-informacziya/ abrufbar.',
          '6.2. Auf diese Datenschutzerklärung und die Rechtsbeziehungen zwischen dem Nutzer und dem Betreiber, die sich aus ihrer Anwendung ergeben, findet das Recht der Russischen Föderation Anwendung.',
          '6.3. Bitte senden Sie Anregungen und Fragen zu dieser Datenschutzerklärung an sales@riverside-relax.ru.',
        ].join('\n'),
      },
    ],
  },
  zh: {
    title: '隐私政策',
    intro: [
      '加里宁格勒，2025 年 7 月 10 日',
      '本隐私政策（以下简称“本政策”）适用于 RiverSide 酒店有限责任公司（纳税人识别号 3906313350，国家基本注册号 1133926049179，以下简称“运营方”）在用户使用 https://riverside-relax.ru/ 网站（以下简称“本网站”）期间可能获取的与用户有关的所有信息。https://riverside-relax.ru/river-beach/ 栏目除外。',
      '用户使用本网站即表示无条件同意本政策及其中有关处理所收集数据的条款。如果用户不同意本政策的条款，必须立即停止使用本网站。',
    ].join('\n'),
    sections: [
      {
        title: '1. 用户信息',
        body: [
          '1.1. 本政策所称的用户信息包括以下内容。',
          '1.1.1. 用户在使用本网站时自行提供的个人相关信息，包括个人数据（姓名、联系电话和电子邮箱地址）。',
          '1.1.2. 在用户使用本网站时自动收集的数据，包括 IP 地址、Cookie 中的信息、用户的浏览器信息、访问时间、所请求页面的地址及来源页地址（上一页面的地址）。',
          '1.2. 运营方不核实用户所提供信息的真实性，也不审查用户的民事行为能力。运营方假定用户提供了使用本网站所需的真实、充分的信息，并有权提供这些信息。',
        ].join('\n'),
      },
      {
        title: '2. 收集和处理信息的目的',
        body: [
          '2.1. 运营方仅收集和保存履行与用户达成的协议及签订的合同所必需的信息。',
          '2.2. 运营方可将用户信息用于以下目的。',
          '2.2.1. 确认与运营方达成协议或签订合同的当事人的身份。',
          '2.2.2. 为用户提供个性化服务。',
          '2.2.3. 与用户联系，包括发送通知、请求和信息，以及处理用户的咨询和申请。',
          '2.2.4. 当用户在使用本网站时遇到问题，为其提供有效的客户服务和技术支持。',
          '2.2.5. 提高本网站的质量和易用性，开发新功能和服务。',
          '2.2.6. 确定用户所在位置，以保障安全并防范欺诈。',
          '2.2.7. 经用户同意，以本网站或其合作伙伴的名义向用户提供产品更新、优惠活动、价格信息、电子简报及其他资讯。',
          '2.2.8. 经用户同意开展广告活动。',
          '2.2.9. 允许用户访问本网站合作伙伴的网站或服务，以获取产品、更新和服务。',
        ].join('\n'),
      },
      {
        title: '3. 信息处理及向第三方提供信息的条件',
        body: [
          '3.1. 运营方依照内部规定保存用户信息。',
          '3.2. 运营方对用户信息予以保密，但现行法律另有规定或用户已自行公开相关信息的情况除外。',
          '3.3. 在以下情况下，运营方有权向第三方提供用户信息。',
          '3.3.1. 用户已同意提供相关信息。',
          '3.3.2. 向用户提供特定服务需要传递相关信息。',
          '3.3.3. 俄罗斯联邦法律规定可提供相关信息。',
          '3.4. 运营方在处理用户个人数据时遵循俄罗斯联邦第 152-FZ 号《个人数据法》。',
        ].join('\n'),
      },
      {
        title: '4. 用户修改信息',
        body: '4.1. 用户可随时发送电子邮件至运营方邮箱 sales@riverside-relax.ru，更改、更新或补充其提供的全部或部分信息，也可申请删除已提供的信息。',
      },
      {
        title: '5. 安全措施',
        body: '5.1. 运营方采取必要且充分的组织和技术措施，保护用户信息，防止非法或意外访问、销毁、篡改、封锁、复制、传播以及第三方对信息实施的其他违法行为。',
      },
      {
        title: '6. 最终条款',
        body: [
          '6.1. 运营方有权修改本隐私政策。除新版政策另有规定外，新版政策自发布之时起生效。用户可随时通过 https://riverside-relax.ru/pravovaya-informacziya/ 查阅现行版本。',
          '6.2. 本政策以及因适用本政策而在用户与运营方之间产生的关系，均适用俄罗斯联邦法律。',
          '6.3. 如对本隐私政策有任何建议或疑问，请发送电子邮件至 sales@riverside-relax.ru。',
        ].join('\n'),
      },
    ],
  },
};
