# MAC Group website

An original static website personalized from the supplied `MAC_Group_Company_Profile (4).pdf` (2026). MAC Group (Muhammad Ali Contracting), its Islamabad location, services, named clients and contact details are taken from that profile. The page copy and geometric brand mark are original; the mark is **not** the company's supplied logo. No Techno Q code, copy, logos or assets are used. Confirm with MAC Group that the profile, client names, credentials and contact information are approved and current before public deployment.

The styling uses an orange, charcoal, white and light-neutral palette inspired by the earlier reference site's colors. Softech Microsystems is identified **only as MAC Group's partner for Sophos**, not as MAC Group itself; partner projects and statistics are not claimed as MAC Group work. The profile's partner authorization is dated 16 November 2026–15 November 2027 and should be rechecked before publication. The named clients have no specific project scope or outcomes in the supplied profile, so none are attributed to them here. Unverified financial, board, industry project and certification claims are not made.

## Photo credits

All photographs are stored locally in `assets/` as resized Wikimedia Commons downloads and used **only as illustrations**, not as photographs of MAC Group projects, customers, facilities or employees. CSS crops the images to fit the layout; the downloaded files have not been edited. CC0 requires no attribution, but sources are included for transparency.

| Local file | Photographer | Source | License |
| --- | --- | --- | --- |
| `assets/office-seating.jpg` | Loominade | [LOOM office seating](https://commons.wikimedia.org/wiki/File:LOOM_office_seating.jpg) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `assets/office-worker.jpg` | Jadon Barnes | [Lone office worker](https://commons.wikimedia.org/wiki/File:Lone_office_worker_(Unsplash).jpg) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `assets/meeting-room.jpg` | Breather | [Chairs in a meeting room](https://commons.wikimedia.org/wiki/File:Chairs_in_a_meeting_room_(Unsplash).jpg) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `assets/server-technician.jpg` | Derrick Coetzee | [Technician at NERSC](https://commons.wikimedia.org/wiki/File:Technician_with_laptop_working_on_server_rack_at_NERSC.jpg) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `assets/server-rack.jpg` | Derrick Coetzee | [Rear of rack at NERSC](https://commons.wikimedia.org/wiki/File:Rear_of_rack_at_NERSC_data_center_-_closeup.jpg) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `assets/auditorium.jpg` | Marcbela | [Worcester Memorial Auditorium](https://commons.wikimedia.org/wiki/File:Worcester_Memorial_Auditorium_-_Interior.jpg) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `assets/hotel-lobby.jpg` | Chainwit | [Montien Hotel lobby](https://commons.wikimedia.org/wiki/File:Montien_Hotel,_Si_Lom,_Bangkok_(2022)_-_lobby_interior.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) — resized thumbnail and cropped in layout |

## Preview

Open `index.html` in a browser. For full clipboard functionality on the contact page, serve the folder from `localhost` or HTTPS (for example with `npx serve .` if a static server is available).

## Pages and interactions

- Home, About, Services, Clients & sectors, Contact, plus individual pages for every menu destination. Legacy paths from the original site remain to preserve links, even where the new page subject differs from the URL.
- Responsive six-group dropdown navigation with keyboard-accessible links
- Client category filters
- Contact form validates required fields and copies an inquiry; it **does not send or store messages**. The profile's verified phone number and email provide direct contact. Connect the form to a real backend or form service only after updating its privacy copy.

Google Fonts are requested at runtime; local system-font fallbacks are provided. The PDF is a local source document, not linked or republished as a downloadable website asset.

The submenu page data and navigation are maintained in `site-map.js`. After editing them, run `node build-pages.js` to regenerate the nested HTML pages. Contact MAC Group for approved biographies, project imagery and detailed references before adding them.
