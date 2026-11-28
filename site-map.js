const page = (label, path, intro, topics) => ({ label, path, intro, topics });

const siteMap = [
  {
    label: 'Company',
    pages: [
      { label: 'About MAC Group', path: 'about.html' },
      page('Company Profile', 'company/history.html', 'MAC Group (Muhammad Ali Contracting) is an Islamabad-based contractor focused on surveillance and IT infrastructure.', ['Base: Islamabad, Pakistan; serving projects in Islamabad and Rawalpindi.', 'Specialisms: CCTV and security surveillance, structured cabling, networking, server rooms and cybersecurity.', 'Supporting work: ELV, fire protection, electrical, HVAC, plumbing, maintenance, fit-out and supply.']),
      page('Vision, Mission & Values', 'company/vision-mission.html', 'MAC Group aims to deliver security and IT systems that work from day one, with clear communication and test records.', ['Vision: be the first call in Pakistan for surveillance, networking and cybersecurity projects that have to be right the first time.', 'Mission: design, install and support security and IT systems with qualified people and complete test records.', 'Values: integrity and respect; safety, security and service; innovation and teamwork.']),
      page('Health, Safety & Quality', 'company/management-commitment.html', 'Site supervision, inspection and documented handover are part of MAC Group’s stated approach.', ['Safety: risk assessments, method statements, PPE and electrical isolation before work.', 'Quality: approved drawings, inspection plans, cable certification and camera image checks.', 'Environment: manage packaging, old equipment, dust and noise responsibly.']),
      page('People & Operations', 'company/leadership.html', 'MAC Group’s profile identifies project, engineering, site and support roles for delivery.', ['Management: managing director Muhammad Ali and a general manager / operations role.', 'Delivery: project managers, network and security engineers, CCTV and ELV engineers, supervisors and technicians.', 'Support: HSE and QA/QC, procurement, finance and administration.']),
      page('Management Structure', 'company/board-of-directors.html', 'The company profile outlines operational leadership; it does not provide a board-of-directors roster.', ['Leadership: Muhammad Ali is named as managing director.', 'Divisions: CCTV and security; IT and networking; ELV and electrical; MEP and facility.', 'Governance: request official director or board information directly from MAC Group.']),
    ],
  },
  {
    label: 'Services', overview: 'solutions.html',
    pages: [
      page('CCTV & Surveillance', 'solutions/audiovisual.html', 'MAC Group designs and installs IP camera systems, from site survey to operator handover.', ['Coverage: indoor, outdoor and perimeter camera planning.', 'Recording: NVR and VMS systems sized to retention needs.', 'Handover: camera schedules, as-built documentation and operator training.']),
      page('ELV & Access Control', 'solutions/extra-low-voltage.html', 'Low-current systems are planned alongside the CCTV and networks MAC Group delivers.', ['Access: card, biometric and face access systems.', 'Entry: turnstiles, barriers, gates and intercom.', 'Integration: intrusion alarms, public address and time attendance.']),
      page('Control Rooms & Video', 'solutions/broadcast-infrastructure.html', 'Surveillance control rooms bring camera feeds, operators and recording together.', ['Monitoring: video walls, consoles and workstations.', 'Viewing: secure remote and multi-site access.', 'Analytics: ANPR, line-crossing and people-counting options.']),
      page('IT Infrastructure', 'solutions/it-business-solutions.html', 'MAC Group installs passive and active networks for offices, hotels, campuses and control rooms.', ['Cabling: Cat6, Cat6A and fibre, routed and terminated.', 'Networks: LAN / WAN switching, routing, VLANs and enterprise Wi-Fi.', 'Testing: links tested, labelled and documented.']),
      page('Servers & Storage', 'solutions/erp-solutions.html', 'Server rooms, racks and storage are part of MAC Group’s IT infrastructure scope; ERP software is not listed in the profile.', ['Fit-out: server rooms, data-centre spaces and rack layout.', 'Equipment: servers, storage, UPS and rack power.', 'Documentation: patching, testing and handover records.']),
      page('Electrical & Lighting', 'solutions/lighting-systems.html', 'Electrical works supply the lighting and backed-up power that CCTV and IT systems depend on.', ['Distribution: LV panels, MDBs, SMDBs and DBs.', 'Containment: cable trays, ladders and trunking.', 'Power: UPS, inverters, solar back-up, earthing and lightning protection.']),
      page('Hospitality Systems', 'solutions/hospitality-solutions.html', 'MAC Group lists hospitality among the sectors it serves with surveillance, networking and guest connectivity.', ['Security: hotel surveillance and room access.', 'Connectivity: guest Wi-Fi and data networks.', 'Delivery: survey, installation, testing and documented handover.']),
      page('Site Survey & Design', 'solutions/solutions-architecture.html', 'Every camera plan and network design begins with a site walk and the client’s operational requirements.', ['Survey: review risks, cable routes and existing infrastructure.', 'Design: prepare camera plans, network designs and bills of quantities.', 'Approval: agree equipment, coverage and storage before installation.']),
      page('Maintenance & Support', 'solutions/continuity-assurance.html', 'MAC Group describes planned visits, renewals and call-out support as part of its professional services.', ['Contracts: annual maintenance and service-level arrangements.', 'Checks: CCTV and network health, firmware and licence renewals.', 'Response: breakdown support and operator training.']),
    ],
  },
  {
    label: 'Sectors & Clients', overview: 'case-studies.html',
    pages: [
      page('Banking', 'projects/financial-institutions.html', 'The company profile lists banking as a sector MAC Group serves; it does not name a banking client.', ['Surveillance: branch CCTV and monitoring requirements.', 'Access: vault and controlled-area entry.', 'Networking: secure connectivity planned to site needs.']),
      page('Corporate', 'projects/corporate.html', 'MAC Group names Mia Corporation and EMC Corporation among its corporate clients.', ['Infrastructure: structured cabling and secure networks.', 'Security: firewalls and access control.', 'Client details: the profile does not specify project scope or measured results for these clients.']),
      page('Education', 'projects/education.html', 'Education is among the sectors described in MAC Group’s profile; no specific institution is named.', ['Connectivity: campus Wi-Fi and data networks.', 'Surveillance: CCTV planned around site coverage needs.', 'Security: content filtering and controlled access where required.']),
      page('Healthcare', 'projects/healthcare.html', 'The profile lists healthcare as a sector for surveillance and resilient networks, without naming a facility.', ['Monitoring: patient-safe surveillance planning.', 'Networking: dependable infrastructure for operations.', 'Delivery: systems designed around the site’s requirements.']),
      page('Hospitality', 'projects/hospitality-leisure.html', 'MiCASA Hotel Islamabad is named in the MAC Group profile as a hospitality client.', ['Location: Islamabad, Pakistan.', 'Scope: hotel surveillance, guest Wi-Fi and access are listed sector capabilities, not attributed to this specific client.', 'Evidence: the profile does not provide a detailed project brief or outcomes for MiCASA.']),
      page('Control Room Environments', 'projects/media.html', 'MAC Group designs video monitoring environments; media production projects are not identified in its profile.', ['Viewing: operator consoles and workstations.', 'Displays: video walls for live camera feeds.', 'Recording: NVR or VMS systems sized to operational needs.']),
      page('Industrial', 'projects/oil-gas.html', 'Industrial sites are listed among MAC Group’s target sectors; no oil-and-gas client is identified.', ['Perimeter: camera coverage of boundaries and entrances.', 'Connectivity: plant-floor networking.', 'Planning: survey and risk-led design before installation.']),
      page('Buildings & Estates', 'projects/residential.html', 'Building services and site infrastructure can be coordinated with security and IT works.', ['Supporting works: electrical, HVAC, plumbing and fit-out.', 'Entry: access control, intercom and gates.', 'Maintenance: planned and reactive support.']),
      page('Retail', 'projects/retail-outlets.html', 'Retail is a sector listed in the MAC Group profile; no retailer is named.', ['Surveillance: loss-prevention CCTV.', 'Networks: point-of-sale connectivity.', 'Access: entry and restricted-area control.']),
      page('Facilities & Venues', 'projects/sports-facilities.html', 'MAC Group offers security and building services for varied sites; no sports facility is named in the profile.', ['Security: perimeter and entry monitoring.', 'Networks: Wi-Fi and structured cabling.', 'Services: electrical, mechanical and facility maintenance.']),
      page('Public Sector', 'projects/government.html', 'Public-sector facilities are included in the profile’s sectors; specific government clients are not named.', ['Buildings: secure access and surveillance.', 'Networks: documented and segmented infrastructure.', 'Review: site and client requirements guide each system design.']),
      { label: 'Named Clients', path: 'case-studies.html' },
      page('Testing & Handover', 'projects/quality-focus.html', 'MAC Group describes testing and documentation as part of each handover.', ['Test: certify cable links and record camera image checks.', 'Document: as-built drawings, O&M manuals and test reports.', 'Train: provide operator guidance and address snags before handover.']),
    ],
  },
  {
    label: 'Partner & Supply',
    pages: [
      page('Supply Channels', 'partners/audiovisual.html', 'MAC Group describes sourcing genuine equipment from authorized channels; no audiovisual vendor partnership is stated.', ['Equipment: CCTV cameras, NVRs and storage.', 'Infrastructure: switches, routers, Wi-Fi and cable.', 'Support: warranties accompany supplied equipment as described in the profile.']),
      page('Hospitality Supply', 'partners/hospitality-business-solutions.html', 'Hospitality is among MAC Group’s stated sectors; the profile does not list hospitality software partners.', ['Security: surveillance and access products.', 'Networks: guest connectivity and cabling.', 'Sourcing: products supplied through authorized channels.']),
      page('ELV Equipment', 'partners/control-systems.html', 'MAC Group supplies and integrates low-current equipment as part of its building-services offering.', ['Access: card and biometric devices, gates and turnstiles.', 'Communication: intercom and public address.', 'Safety: fire alarm devices and emergency lighting.']),
      page('Softech Microsystems', 'partners/it-business-solutions.html', 'The MAC Group profile identifies Softech Microsystems as its authorized partner for Sophos solutions.', ['Relationship: Sophos licensing, pre-sales and technical support through Softech.', 'Credentials: the profile describes Softech, not MAC Group, as a Sophos Gold Partner.', 'Validity: the included authorization is dated 16 November 2026 to 15 November 2027; confirm current status before purchase.']),
      page('Electrical Supply', 'partners/lighting.html', 'MAC Group lists electrical systems, power distribution and associated supplies in its profile.', ['Equipment: LV panels, UPS and rack power.', 'Works: cable containment, earthing and lightning protection.', 'Limit: no specific lighting-brand endorsement is documented.']),
      page('Sophos Security', 'partners/security-systems.html', 'Sophos products are described in the profile as supplied through MAC Group’s relationship with Softech Microsystems.', ['Firewall: perimeter security and VPN.', 'Endpoint: Intercept X and email security.', 'Services: secure remote access, segmentation and licensing renewals.']),
    ],
  },
  {
    label: 'Company Details',
    pages: [
      page('Registration', 'investors/overview.html', 'MAC Group’s company profile provides registration identifiers, but does not describe an investment offering.', ['Company: Muhammad Ali Contracting (MAC Group).', 'Registration: H816098-5, as printed in the company profile.', 'Contact: request official registration documents from the company.']),
      page('Tax Information', 'investors/information.html', 'The company profile lists a National Tax Number for MAC Group.', ['NTN: 3720162175825, as printed in the profile.', 'Authority: Federal Board of Revenue.', 'Verification: obtain current official documentation from MAC Group when needed.']),
      page('Business Profile', 'investors/financial-disclosure.html', 'MAC Group’s supplied profile describes its services, not audited financial performance.', ['Core: surveillance and IT infrastructure.', 'Supporting: eight building-service areas described in the profile.', 'Disclosure: no financial statements or investment materials are provided.']),
      page('Company Profile 2026', 'investors/presentations.html', 'The supplied 2026 profile summarizes MAC Group’s services, sectors and named clients.', ['Services: CCTV, IT infrastructure and Sophos-backed cybersecurity.', 'Clients: MiCASA Hotel Islamabad, Mia Corporation and EMC Corporation.', 'Currency: contact MAC Group for the latest approved company materials.']),
      page('Organization', 'investors/corporate-governance.html', 'The profile shows management, project and technical divisions; it does not include governance disclosures.', ['Management: managing director Muhammad Ali.', 'Operations: project managers, HSEQ, procurement and finance.', 'Teams: CCTV, IT, ELV, electrical, MEP and facility services.']),
      page('Credentials', 'investors/sharia-compliance.html', 'The supplied profile lists company registration and a dated Softech partner authorization; it makes no Sharia-compliance claim.', ['Registration: H816098-5.', 'Tax: NTN 3720162175825.', 'Authorization: Softech Microsystems partnership for Sophos solutions, dated 16 November 2026 to 15 November 2027.']),
    ],
  },
  {
    label: 'How We Work',
    pages: [
      page('Site Surveys', 'news/blog.html', 'MAC Group begins with a site visit to understand the client’s requirements and cable routes.', ['Scope: identify risks and intended coverage.', 'Design: prepare camera and network plans.', 'Estimate: develop a bill of quantities.']),
      page('Maintenance', 'news/newsletters.html', 'Maintenance contracts and call-out services are described in MAC Group’s company profile.', ['Planned: routine site visits and health checks.', 'Preventive: firmware and licence renewals.', 'Reactive: breakdown support and spares.']),
      page('Project Photography', 'news/gallery.html', 'The photos on this site are licensed stock illustrations, not photographs of MAC Group sites or clients.', ['Privacy: no client facility imagery is published from the supplied profile.', 'Licensing: image credits and conditions are listed in the README.', 'Projects: contact MAC Group for approved project materials.']),
      page('Operator Training', 'news/video-playlist.html', 'MAC Group lists operator training as part of its handover; no company videos were supplied.', ['Training: demonstrate daily use of CCTV and monitoring systems.', 'Records: provide camera schedules, credentials and test results.', 'Handover: close snags and deliver as-built drawings.']),
      page('Partner Track Record', 'news/media-cuts.html', 'The company profile includes Softech Microsystems’ track record as partner background, not work completed by MAC Group.', ['Partner: Softech Microsystems, founded in 1987 according to the profile.', 'Projects: banking, manufacturing Wi-Fi and government storage examples belong to Softech.', 'Attribution: no Softech client logos or third-party project images are reproduced here.']),
      page('Get in Touch', 'news/press-releases.html', 'For verified announcements, project details or current credentials, contact MAC Group directly.', ['Email: info@macgrouppk.com.', 'Phone: 0327 5162597.', 'Office: Islamabad, Pakistan.']),
    ],
  },
];

if (typeof module !== 'undefined' && module.exports) module.exports = siteMap;
if (typeof window !== 'undefined') window.siteMap = siteMap;
