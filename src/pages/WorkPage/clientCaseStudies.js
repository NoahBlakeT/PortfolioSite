export const clientCaseStudies = {
  philips: {
    id: 'philips',
    title: 'Philips',
    eyebrow: 'UX/UI Internship',
    introduction: 'MyShop is Philips’ online store for current and former employees. Shoppers were having trouble telling similar products apart, so I led a redesign to help them narrow down their options and choose what fit their needs.',
    metaItems: [
      { label: 'Role', value: 'UX/UI Design Intern' },
      { label: 'Team', value: 'Sole UX designer' },
      { label: 'Tools', value: 'Figma, FigJam' }
    ],
    story: [
      {
        heading: 'Start where shoppers lose confidence',
        body: 'Employees were visiting other retailers to work out which Philips product to buy. I mapped their shopping journey and found that the uncertainty started on MyShop’s category pages, where similar products were hard to tell apart. That gave us a reason to focus the redesign there.'
      },
      {
        heading: 'Make similar products easier to compare',
        body: 'I brought details like capacity onto the product cards and designed a side-by-side comparison for closer decisions. In usability sessions, shoppers could use the comparison once they found it, but nobody opened it unprompted. I revised how shoppers enter comparison and made it clearer what MyShopper, an optional shopping assistant, could help them choose.'
      }
    ],
    outcome: {
      heading: 'Parts of the design made it into MyShop',
      body: 'I handed over the prototype and the research behind it. Philips incorporated parts of the design and adapted them to fit its existing systems.'
    }
  },
  'studio-krom': {
    id: 'studio-krom',
    title: 'Studio Krom',
    eyebrow: 'Client case study',
    introduction: 'Studio Krom asked us to explore digital accessibility. We focused on helping young people and adults with ADHD manage distractions online and developed Center, a browser extension with focus tools people could reach while working or studying.',
    metaItems: [
      { label: 'Role', value: 'UX research, design and development' },
      { label: 'Team', value: 'Team project' },
      { label: 'Tools', value: 'Figma, React' }
    ],
    story: [
      {
        heading: 'Keep support close to the task',
        body: 'I helped plan and run interviews about what gets in the way of focus. We designed Center around the moment someone needs help getting back on task. Putting the tools in one browser menu gave people a place to turn without asking them to leave the page they were working on.'
      },
      {
        heading: 'Build and test the extension',
        body: 'I designed the menu and built its front end in React. Someone returning to a task could open it, explore a tool and see what it did before choosing it. I tested whether people could find the tool they wanted and used their feedback to clarify the controls.'
      }
    ],
    outcome: {
      heading: 'Best Digital Accessibility Concept',
      body: 'Our team won the award for Center. We delivered an interactive prototype, the design guidelines and a working React front end for the Chrome extension.'
    }
  },
  hulan: {
    id: 'hulan',
    title: 'Hulan',
    eyebrow: 'Client case study',
    introduction: 'We worked with Hulan to help children with learning disabilities practise everyday maths. In Winkel Wijs, players count money and pay for groceries in a supermarket, where the numbers are part of something they recognise from everyday life.',
    metaItems: [
      { label: 'Role', value: 'Visual and interaction design' },
      { label: 'Team', value: 'Team project' },
      { label: 'Tools', value: 'Unity, The Pillo, Apple TV' }
    ],
    story: [
      {
        heading: 'Give players a reason to do the maths',
        body: 'A child spots something they want to buy. Working out what to pay is how they get it. I made a cardboard version of the shop so our team could play through that exchange and discuss it with Hulan. In the digital game, children count out coins using The Pillo, a pressure-sensitive pillow that doubles as a game controller.'
      },
      {
        heading: 'Make the supermarket somewhere children want to play',
        body: 'I looked at how games and children’s TV use colour, movement and reactions to hold attention, then brought those qualities into a shop modelled on familiar Dutch supermarkets. I kept prices easy to pick out and made the checkout react as coins landed, so children could enjoy what was happening and still follow the count.'
      }
    ],
    outcome: {
      heading: 'A playable learning game for Hulan',
      body: 'We built a complete shopping round for Hulan. In an early playtest with children standing in for the intended audience, players recognised the shop and became more engaged when the music and sounds came in. Some still needed a prompt to connect the coins on screen with the amount to pay.'
    }
  },
  heijmans: {
    id: 'heijmans',
    title: 'Heijmans',
    eyebrow: 'Client case study',
    introduction: 'Heijmans wanted to keep its building plans up to date as spaces changed after construction. We designed HeijdAR, a multiplayer hide-and-seek game in augmented reality, to give people who use those buildings a reason to explore them and help document what’s changed.',
    metaItems: [
      { label: 'Role', value: 'Interaction design and development' },
      { label: 'Team', value: 'Team project' },
      { label: 'Tools', value: 'Unity' }
    ],
    story: [
      {
        heading: 'Make exploration part of the game',
        body: 'A better hiding spot might be in the next room. Finding what someone else hid means looking closely at the room you’re in. We chose hide-and-seek because those movements also give a phone’s camera different views of the building. When we tried the idea in person, some players preferred hiding and others preferred seeking. Setting traps gave them a reason to challenge each other to another round.'
      },
      {
        heading: 'Make each hiding spot part of a shared experience',
        body: 'A hiding spot only works if the next player can find it on their own phone. I developed the hiding and seeking interactions in Unity and prototyped a shared reference point so different phones could place an object in the same spot. As Scrum Master, I coordinated the team’s work to bring those pieces together for playtesting.'
      }
    ],
    outcome: {
      heading: 'A playable prototype for Heijmans',
      body: 'We demonstrated a working multiplayer game to Heijmans. Players could leave objects for each other, find them on their own phones and compete for points. The demo showed why people would explore a space together. Whether that exploration captured enough detail to update a maintenance plan remained an open question.'
    }
  }
};
