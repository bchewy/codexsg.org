// Each event uses the same id as its entry in community.js.
// Photo fields are slug, caption, alt text, available WebP widths and thumbnail height.
function collection(album, entries) {
  return entries.map(([slug, title, alt, widths, height]) => ({
    slug, album, title, alt, widths, height,
  }));
}

export const photos = [
  ...collection('sginnovate', [
    ['meetup-sginnovate', 'Meetup at SGInnovate', 'A packed room of builders waving at the camera from both floors of SGInnovate.', [640, 1280, 1920], 427],
    ['worlds', 'Live demos in November', 'A speaker in front of a projected landscape with a reflective sphere.', [640, 1280, 1920], 427],
    ['sagrada', 'Sagrada Família in 3D', 'Two speakers showing a 3D walkthrough of the Sagrada Família.', [640, 1600], 427],
    ['opening', 'From the front row', 'A view of the audience from behind two presenters at SGInnovate.', [640, 1600], 427],
    ['ducks', 'Our smallest attendees', 'Three little rubber ducks beside the microphone on the SGInnovate lectern.', [640, 1600], 427],
    ['campus', 'Walking through campus', 'A presenter showing a building and an outdoor path on the big screen.', [640, 1600], 427],
    ['welcome', 'Checking in', 'Volunteers welcoming people at the glass doors beside a blue community meetup banner.', [640, 1600], 427],
    ['pitch', 'On the big screen', 'A community member explaining a project score on screen.', [640, 1600], 427],
  ]),
  ...collection('smu', [
    ['smu', 'Friday night at SMU', 'The group posing between curved rows of desks after the SMU .Hack meetup.', [640, 1280, 1920], 480],
    ['racing', 'One more lap!', 'A racing game on two big screens in the lecture theatre.', [640, 1280, 1920], 427],
    ['hallway', 'After the talks', 'People laughing together in the hallway outside the lecture theatre.', [640, 1280, 1920], 427],
    ['friends', 'Friends at SMU', 'Four friends smiling for a photo after the talks.', [640, 1600], 427],
    ['slice', 'Pizza break', 'Two people showing their pizza boxes to the camera.', [640, 1600], 427],
    ['live-demo', 'Inside the demo', 'A speaker beside a projection of four colourful timelines.', [640, 1600], 427],
    ['full-house', 'From the back row', 'Open laptops and a busy lecture theatre viewed from the back.', [640, 1600], 427],
    ['cruise', 'Codex Cruise', 'A presenter introducing Codex Cruise on two screens.', [640, 1600], 427],
    ['questions', 'Any questions?', 'Attendees listening to a question in the lecture theatre.', [640, 1600], 427],
    ['discuss', 'The conversation continues', 'A small group swapping ideas after the meetup.', [640, 1600], 427],
  ]),
  ...collection('devday', [
    ['exchange', 'DevDay Exchange', 'The Singapore DevDay Exchange crowd posing in an auditorium.', [640, 1280, 1920], 480],
    ['rover', 'A demo on wheels', 'A small four-wheeled rover on the carpet at DevDay Exchange.', [640, 1600], 427],
    ['stage', 'Taking the mic', 'A presenter with a microphone and laptop at the lectern.', [640, 1600], 427],
    ['cup', 'A coffee cup on screen', 'A presenter at DevDay Exchange explaining a 3D model of a cup.', [640, 1600], 427],
    ['exchange-crowd', 'In the audience', 'Attendees following a talk from rows of blue seats.', [640, 1600], 427],
    ['mic', 'Community talks', 'A speaker wearing a red T-shirt and headphones at the podium.', [640, 1600], 427],
  ]),
  ...collection('supabase', [
    ['supa-crowd', 'Builder Day Singapore', 'The Builder Day crowd posing between rows of tables at the end of the night.', [640, 1600], 427],
    ['supa-opening', 'A room full of laptops', 'People settling in around long tables during the opening talk.', [640, 1600], 427],
    ['supa-cheers', 'Mid-build', 'A participant raising a hand among the people working at long tables.', [640, 1600], 427],
    ['supa-stage', 'Meet the builders', 'Four people at the microphone in front of the Supabase banner.', [640, 1600], 427],
    ['supa-test', 'Testing on a phone', 'Two builders comparing a phone with their laptop screen.', [640, 1600], 427],
    ['supa-wide', 'Ninety minutes on the clock', 'Builders filling the room during the Singapore challenge.', [640, 1600], 427],
  ]),
  ...collection('devday-recap', [
    ['recap-party', 'DevDay in Singapore', 'A crowd facing a giant screen in a glass atrium at the DevDay recap party.', [653], 1160],
  ]),
  ...collection('astra-demos', [
    ['astra-demos', 'Astra Demo Night', 'The audience looking towards the closing slide in the hall.', [640, 1160], 480],
  ]),
  ...collection('astra-hack', [
    ['astra-team', 'A table full of ideas', 'A team working side by side with several laptops at the Astra Hackathon.', [640, 1600], 427],
    ['astra-start', 'The hackathon begins', 'A speaker in front of twin screens showing the Astra Hackathon title.', [640, 1600], 427],
    ['astra-pixels', 'A pixel world', 'A demo of a colourful game map projected at the front of the room.', [640, 1600], 427],
    ['astra-friends', 'Taking a break', 'Two smiling teammates seated together at their table.', [640, 1600], 427],
    ['astra-pair', 'Laptops up', 'Two participants holding their laptops and flashing peace signs.', [640, 1600], 427],
    ['astra-team-demo', 'Time to present', 'The group at the front of the room as teams present their work.', [640, 1600], 427],
    ['astra-onstage', 'At the finish', 'Two participants posing on either side of the Astra Hackathon slide.', [640, 1600], 427],
  ]),
  ...collection('astra-commons', [
    ['commons-group', 'Astra Commons', 'A group selfie with builders gathered on the café benches at Astra Commons.', [640, 1600], 480],
    ['commons-speaker', 'An afternoon of demos', 'A presenter standing between a projector and the screen in the café.', [640, 1600], 480],
    ['commons-laptops', 'Packed café tables', 'People with laptops looking towards the front of the café.', [640, 1600], 480],
    ['commons-mic', 'Passing the mic', 'Two speakers talking beside an open laptop at Astra Commons.', [640, 1600], 427],
    ['commons-build', 'Building together', 'Groups sharing tables and working on laptops in the café.', [640, 1600], 427],
    ['commons-colour', 'A closer look', 'A presenter showing a collection of colourful images on the projector.', [640, 1600], 427],
    ['commons-map', 'Mapping it out', 'A presenter in red sharing a map on the large screen.', [640, 1600], 427],
    ['commons-talk', 'One more demo', 'A speaker with a microphone in front of a projected landscape.', [640, 1600], 427],
  ]),
  ...collection('pek-kio', [
    ['pek-workbench', 'At the workbench', 'Three people comparing two laptops at the community centre.', [640, 1600], 427],
  ]),
  ...collection('sites', [
    ['sites-sofa', 'Building from the sofa', 'Two participants with a laptop sitting on a bright red sofa.', [640, 1600], 427],
    ['sites-kickoff', 'Getting started', 'A speaker addressing the tables at the ChatGPT Sites Hackathon.', [640, 1600], 427],
    ['sites-share', 'Around the table', 'Two teammates sharing a laugh as they work at a café table.', [640, 1600], 427],
    ['sites-demos', 'Gathering for demos', 'People facing a projector screen in the café at the end of the evening.', [640, 1600], 427],
    ['sites-pitch', 'Showing the room', 'A presenter speaking beside an open laptop with the audience just behind.', [640, 1600], 427],
    ['sites-present', 'On the microphone', 'A presenter talking with the crowd at the ChatGPT Sites event.', [640, 1600], 427],
  ]),
  ...collection('design', [
    ['design-talk', 'Design with Codex', 'Two presenters in front of the workshop screens, with laptops in the foreground.', [640, 1600], 427],
    ['design-night', 'Light and colour', 'Meng To beside a blue landscape on the large screen.', [640, 1600], 427],
    ['design-attendees', 'Following along', 'A group following the design session with laptops at their table.', [640, 1600], 427],
    ['design-screen', 'Working through a design', 'A presenter talking through an interface on the monitor.', [640, 1600], 427],
    ['design-mountain', 'Design critique', 'Two people reviewing a design featuring a mountain at sunset.', [640, 1600], 427],
    ['design-room', 'After the workshop', 'People chatting in the workshop space after the presentations.', [640, 1600], 427],
    ['design-group', 'Class photo', 'The design masterclass group getting together in front of the screen.', [640, 1600], 427],
  ]),
  ...collection('meetup-4', [
    ['august-start', 'Meetup #4 at SGInnovate', 'A presenter addressing the room beside the blue Meetup #4 slide.', [640, 1600], 427],
    ['august-mic', 'Opening remarks', 'A speaker in a black shirt holding a microphone beside the stage.', [640, 1600], 427],
    ['august-question', 'From the audience', 'An audience member in red raising a hand during the meetup.', [640, 1600], 427],
    ['august-camera', 'On the other side of the lens', 'A photographer holding a camera up towards the viewer.', [640, 1600], 427],
    ['august-demo', 'Community demos', 'A presenter demonstrating a site on stage at Meetup #4.', [640, 1600], 427],
    ['august-blocks', 'A world made of blocks', 'A builder showing a brightly coloured block world on the projector.', [640, 1600], 427],
    ['august-group', 'The August crowd', 'The audience posing together under the mezzanine at SGInnovate.', [640, 1600], 427],
    ['august-friends', 'After the demos', 'Friends smiling for a small group photo after the talks.', [640, 1600], 427],
    ['august-chat', 'More questions', 'Two people talking in the aisle after the August meetup.', [640, 1600], 427],
  ]),
  ...collection('cafe', [
    ['cafe-demo', 'One small screen', 'Several builders looking at a demo on a phone at Cafe Compute.', [640, 1600], 427],
    ['cafe-crowd', 'In the audience', 'A wide view of the audience facing the speakers.', [640, 1600], 427],
    ['cafe-talk', 'A closer look at the code', 'A presenter walking through a demo between two tall displays.', [640, 1600], 427],
    ['cafe-notes', 'Comparing notes', 'A group talking together over drinks after the presentations.', [640, 1600], 427],
    ['cafe-conversation', 'Meeting other builders', 'Small circles of people chatting in the warmly lit room.', [640, 1600], 427],
    ['cafe-lounge', 'In the lounge', 'People gathering around a sofa and high tables at Cafe Compute.', [640, 1600], 427],
  ]),
  ...collection('build-week', [
    ['build-room', 'Build Week Demo Night', 'A view across the packed round tables on Demo Night.', [640, 1600], 480],
    ['build-friends', 'Ready for demos', 'A group taking a selfie near the edge of the room.', [640, 1600], 480],
    ['build-talk', 'Showing the project', 'A presenter next to the screen, photographed from an audience table.', [640, 1600], 480],
    ['build-clap', 'A round of applause', 'An audience member applauding with both hands raised.', [640, 1280], 480],
    ['build-questions', 'Questions from the room', 'A participant at a round table with other builders listening.', [640, 1280], 480],
    ['build-selfie', 'One last group shot', 'A wide selfie of the Demo Night crowd from the front of the room.', [640, 1200], 853],
  ]),
  ...collection('hack-day', [
    ['build-day', 'Build Week Hack Day', 'The Hack Day group posing in a room with tall windows.', [640, 1160], 480],
  ]),
  ...collection('intro', [
    ['better-workshop', 'Codex 101', 'Participants working through the better.sg workshop on laptops.', [640, 1160], 480],
  ]),
  ...collection('roundtable', [
    ['roundtable-group', 'The Meetup #3 crew', 'The June roundtable crowd gathers for a group photo in front of two Codex Meetups screens.', [640, 1280, 1920], 471],
    ['roundtable-entrance', 'Doors open', 'The purple Codex Community Meetup Singapore banner stands beside an open door and rows of empty chairs.', [640, 1440], 732],
    ['roundtable-stickers', 'Stickers at the ready', 'Sheets of Codex stickers on a table as the first few people take their seats.', [640, 870, 1440], 853],
    ['roundtable-room', 'A view from the back', 'Rows of open laptops face a seated speaker between two screens in the wood-panelled room.', [640, 1600], 402],
    ['roundtable-atoll', 'How Codex filed missing issues', 'A speaker gestures beside a slide about Codex creating five issues for the Atoll project.', [640, 1600], 449],
    ['roundtable-audience', 'Following along', 'A side view of the audience, some watching the speaker and others typing on laptops.', [640, 1600], 420],
    ['roundtable-checks', 'Checking the changes', 'The presenter looks down at a laptop as a slide lists the checks Codex ran on the project.', [640, 1600], 480],
    ['roundtable-closed', 'Five issues closed', 'A speaker gestures towards the audience beside a slide showing the five issues Codex closed.', [640, 1440], 642],
    ['roundtable-overnight', 'Setting Codex up for the night', 'Two screens show the slide “Set Codex up before you sleep” above the front row.', [640, 1600], 410],
    ['roundtable-diagram', 'How engineers work with AI', 'A speaker in a black jacket stands beside an illustrated diagram of the work shared by an engineer and an AI assistant.', [640, 1600], 419],
    ['roundtable-factory', 'From skills and goals to a code factory', 'The speaker holds a microphone next to a slide titled “From Skills + Goals to a Code Factory”.', [640, 1600], 427],
    ['roundtable-side', 'A side view of the demo', 'A seated presenter speaks into a microphone with a laptop on a glass table and two screens to his left.', [640, 1600], 480],
    ['roundtable-terminal', 'A live terminal demo', 'A presenter holds a microphone between matching blue terminal windows as people follow along.', [640, 1600], 428],
    ['roundtable-template', 'Inside an email template', 'A speaker walks the room through an HTML email template in a code editor.', [640, 1600], 455],
    ['roundtable-applied', 'Applied AI engineering', 'A presenter introduces his talk beside a slide titled “Applied AI engineering”.', [640, 1600], 425],
    ['roundtable-aisle', 'From across the aisle', 'Attendees turn towards a speaker in a black shirt at the front of the room.', [640, 1280], 474],
    ['roundtable-talk', 'Building custom skills', 'A speaker stands beside a slide on custom skills and how to check an agent’s work.', [640, 1024], 480],
    ['roundtable-question', 'A question from the floor', 'An audience member takes the microphone as others look towards the front of the room.', [640, 1600], 467],
    ['roundtable-phone', 'Running a demo from a phone', 'A seated speaker holds up a phone with its display mirrored on the big screen.', [640, 1600], 481],
    ['roundtable-exchange', 'Comparing notes', 'Two speakers smile on either side of the screen during the phone demo.', [640, 1600], 455],
    ['roundtable-mic', 'One more demo', 'A speaker in a white T-shirt talks into the microphone behind the front row.', [640, 960], 738],
    ['roundtable-laptop', 'Behind the stickered laptop', 'A speaker gestures with one hand as she talks into a microphone behind a laptop covered in stickers.', [640, 1240], 692],
    ['roundtable-front', 'From the front row', 'Attendees face a seated speaker between two screens at the front of the room.', [640, 1600], 468],
    ['roundtable-conversations', 'After the talks', 'People chat in small groups among the rows of chairs after the roundtable.', [640, 1600], 447],
  ]),
  ...collection('grab', [
    ['grab-selfie', 'At Grab Singapore', 'A group selfie in front of a blue Codex meetup sign.', [480], 360],
  ]),
  ...collection('computer-use', [
    ['computer-use', 'Computer Use Hack Night', 'An angled group selfie of attendees at the hack night.', [640, 870], 853],
  ]),
  ...collection('frontend', [
    ['frontend-night', 'Design and frontend', 'A group of builders smiling for a photo at the end of the design hack night.', [680], 510],
  ]),
  ...collection('emergency', [
    ['emergency-hacks', 'Emergency Hackathon', 'The hackathon crowd gathering for a selfie after demos.', [680], 510],
  ]),
  ...collection('meetup-2', [
    ['second-meetup', 'Meetup #2', 'The crowd posing together after the second Codex Community meetup.', [680, 1920], 423],
    ['april-opening', 'What’s new in Codex?', 'A speaker compares charts on two screens in front of a packed room.', [640, 1600], 480],
    ['april-babylon', 'The Hanging Gardens of Babylon', 'A boat floats through a virtual recreation of Babylon on the screens behind the presenter.', [640, 1200], 853],
    ['april-subagents', 'A team of coding agents', 'A view from the back row as the speaker explains how to delegate work to subagents.', [640, 1200], 853],
    ['april-codedb', 'Introducing CodeDB', 'Audience members hold up their phones as the CodeDB title slide comes up.', [640, 1600], 480],
    ['april-tools', 'Inside the CodeDB toolkit', 'The presenter stands beside a diagram of the tools that help agents search a codebase.', [640, 1600], 480],
    ['april-performance', 'Performance engineering with AI', 'A speaker at the lectern opens his talk on performance engineering.', [640, 1600], 480],
    ['april-flamegraphs', 'Spotting bottlenecks', 'Colourful flame graphs and performance charts fill both screens.', [640, 1600], 480],
    ['april-kubernetes', 'Mapping a Kubernetes cluster', 'A speaker shows a cluster as a web of red and blue dots connected by lines.', [640, 1600], 480],
    ['april-architecture', 'How the graph works', 'The presenter walks through a diagram connecting Kubernetes, a graph database and a coding agent.', [640, 1600], 480],
    ['april-computer-use', 'Building a computer use tool', 'Zane shows a recording of his computer use project on two blue screens.', [640, 1600], 480],
    ['april-adapter', 'Tools you can build yourself', 'Zane stands beside a slide about a Codex adapter for Pi.', [640, 1200], 853],
    ['april-selfie', 'One last selfie', 'Six people lean into the frame for a selfie after the talks.', [640, 1086], 853],
  ]),
  ...collection('openclaw', [
    ['openclaw-room', 'Meetup #1 at OpenSourced', 'A crowd fills the room for a lightning talk on OpenClaw security and access controls.', [640, 1024], 480],
    ['openclaw-print', 'A keepsake from OpenClaw', 'A hand holding a small instant print of the crowd in front of the meeting room.', [360], 480],
    ['openclaw-bakery', 'Taking orders at a home bakery', 'The audience watches a slide about an order getting lost between two agents.', [640, 1600], 427],
    ['openclaw-costs', 'The cost of running agents', 'A projected slide compares AirShelf’s costs before and after switching to Codex.', [640, 768], 853],
    ['openclaw-offshoal', 'OffShoal on the big screen', 'The same little speedboat appears on a laptop and the projection across the room.', [640, 768], 853],
    ['openclaw-context', 'Sharing context with Codex Together', 'A graph of connected dots glows blue on the wall above the audience.', [640, 768], 853],
    ['openclaw-group', 'After the lightning talks', 'Seven people pose together, several holding up round wooden tokens.', [640, 1280], 960],
    ['openclaw-souvenir', 'A group photo to take home', 'A freshly developed instant photo of the group held up in the meeting room.', [360], 480],
  ]),
  ...collection('first', [
    ['first-talk', 'Codex at Singtel', 'A presenter at the Singtel lectern introduces the Codex app in front of three blue panels.', [640, 870, 1440], 853],
  ]),
  ...collection('codex-hack', [
    ['february-hack', 'The February hackathon', 'A group posing in front of the blue Codex Hackathon backdrop.', [510], 680],
  ]),
  ...collection('smu-workshop', [
    ['january-room', 'January at SMU', 'Students watching a workshop projected on two screens at SMU.', [640, 1160], 360],
    ['january-talk', 'Introducing Codex', 'A speaker introducing Codex on the main screen at the January workshop.', [640, 1600], 480],
    ['january-pizza', 'Pizza for the whole room', 'A row of open pizza boxes laid out along a table.', [640, 1200], 854],
    ['january-project', 'From the front row', 'Participants working on laptops while a web project is shown on both screens.', [640, 1600], 480],
    ['january-group', 'After class', 'The workshop crowd posing in the lecture theatre after the session.', [480], 360],
  ]),
];

export const photoBySlug = new Map(photos.map(photo => [photo.slug, photo]));
export const photosByEvent = Map.groupBy(photos, photo => photo.album);

// Start each pass with one shot from each event, so the gallery opens with a mix of dates.
export function cameraRoll(events) {
  const groups = events.map(e => photosByEvent.get(e.id)).filter(Boolean);
  const longest = Math.max(0, ...groups.map(group => group.length));
  const result = [];
  for (let index = 0; index < longest; index++) {
    for (const group of groups) if (group[index]) result.push(group[index]);
  }
  return result;
}
