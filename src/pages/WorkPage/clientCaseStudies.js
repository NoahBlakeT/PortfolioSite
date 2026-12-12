import kromAffinityMapPreview from '../../assets/images/previews/krom-research.webp';
import kromAffinityMap from '../../assets/images/affinity map krom.jpg';
import kromUiPrototype from '../../assets/images/krom ui prototype.png';
import kromUiHover from '../../assets/images/Timer Hover.png';
import kromStoryboardPreview from '../../assets/images/previews/storyboard.webp';
import kromStoryboard from '../../assets/images/Storyboard krom.png';
import kromGuidelines from '../../assets/images/image (5).png';
import philipsMyshopper from '../../assets/images/Myshopper.png';
import philipsL2 from '../../assets/images/Website Philips L2.png';
import philipsSketchesPreview from '../../assets/images/previews/philips-sketches.webp';
import philipsSketches from '../../assets/images/Sketches.png';
import philipsAffinityMapPreview from '../../assets/images/previews/philips-research.webp';
import philipsAffinityMap from '../../assets/images/Frame 50.png';
import paperPrototype from '../../assets/images/hulan-paper-prototype.webp';
import paperPrototypePreview from '../../assets/images/previews/hulan-paper-prototype.webp';
import moodboard from '../../assets/images/hulan-moodboard.webp';
import moodboardPreview from '../../assets/images/previews/hulan-moodboard.webp';
import hulanGameplay from '../../assets/video/winkel-wijs-gameplay.mp4';
import hulanPoster from '../../assets/video/winkel-wijs-poster.webp';
import heijmansScoringFlow from '../../assets/images/heijmans-scoring-flow.webp';
import heijmansScoringFlowPreview from '../../assets/images/previews/heijmans-scoring-flow.webp';
import heijmansUiSketches from '../../assets/images/heijmans-ui-sketches.webp';
import heijmansUiSketchesPreview from '../../assets/images/previews/heijmans-ui-sketches.webp';

export const clientCaseStudies = {
  philips: {
    id: 'philips',
    feature: {
      id: 'philips-l2',
      title: 'Product category redesign',
      summary: 'Shoppers can compare air fryers side by side before opening a product page.',
      src: philipsL2,
      allowZoom: true,
      alt: 'Philips MyShop product category page redesign'
    },
    introduction: 'Employees were leaving Philips’ own online store to compare Philips products elsewhere. I led the redesign of MyShop’s category pages to help shoppers see what sets similar products apart.',
    metaItems: [
      { label: 'Role', value: 'UX research and interface design' },
      { label: 'Team', value: 'Sole UX designer' },
      { label: 'Tools', value: 'Figma, FigJam' }
    ],
    story: [
      {
        heading: 'Where shoppers lost confidence',
        media: [
          {
            id: 'philips-affinity-map',
            title: 'Affinity map',
            summary: 'How I grouped what I learned about the employee shopping experience.',
            src: philipsAffinityMap,
            previewSrc: philipsAffinityMapPreview,
            allowZoom: true,
            alt: 'Philips MyShop affinity map'
          },
          {
            id: 'philips-sketches',
            title: 'Sketches',
            summary: 'Early ideas for how shoppers could browse and compare products.',
            src: philipsSketches,
            previewSrc: philipsSketchesPreview,
            allowZoom: true,
            alt: 'Early sketches for Philips MyShop'
          }
        ],
        body: 'I mapped the shopping journey and traced the uncertainty back to the product list. Shoppers could see several similar models at once, but it was hard to tell which one suited them. I brought details like capacity onto the product cards so people could narrow down their options at a glance.'
      },
      {
        heading: 'A comparison tool shoppers overlooked',
        media: [
          {
            id: 'philips-myshopper',
            title: 'MyShopper assistant',
            summary: 'An assistant concept for shoppers who want help choosing a product.',
            src: philipsMyshopper,
            alt: 'Philips MyShopper assistant concept'
          }
        ],
        body: 'In usability sessions, shoppers could compare products side by side once they found the feature. Nobody opened it without a prompt. I changed how shoppers could start a comparison and clarified what they could ask MyShopper, the optional shopping assistant.'
      }
    ],
    outcome: {
      heading: 'Parts of the design made it into MyShop',
      body: 'I handed over the prototype and the research behind it. Philips incorporated parts of the design and adapted them to fit its existing systems.'
    }
  },
  'studio-krom': {
    id: 'studio-krom',
    feature: {
      id: 'krom-ui',
      images: [
        {
          id: 'krom-main-menu',
          title: 'Main menu',
          summary: 'Focus tools in one place.',
          src: kromUiPrototype,
          alt: 'Center main menu with five focus tools around a central button',
          allowZoom: true
        },
        {
          id: 'krom-menu-hover',
          title: 'On hover',
          summary: 'Each tool reveals what it does.',
          src: kromUiHover,
          alt: 'Main menu with the clock icon highlighted and its name and description shown below.',
          allowZoom: true
        }
      ]
    },
    introduction: 'For Studio Krom, I helped design and build Center, a browser extension for people with ADHD. When a distraction interrupts work or study, they can reach for a focus tool without leaving the page.',
    award: 'Winner · Best Digital Accessibility Concept',
    metaItems: [
      { label: 'Role', value: 'UX research, design and development' },
      { label: 'Team', value: 'Team project' },
      { label: 'Tools', value: 'Figma, React' }
    ],
    story: [
      {
        heading: 'Keep support close to the task',
        media: [
          {
            id: 'krom-research',
            title: 'Affinity mapping session',
            summary: 'Themes from the research that helped us decide what to design for.',
            src: kromAffinityMap,
            previewSrc: kromAffinityMapPreview,
            allowZoom: true,
            alt: 'Affinity mapping board used for research synthesis'
          },
          {
            id: 'krom-storyboard',
            title: 'Storyboard',
            summary: 'When someone might reach for the extension while browsing.',
            src: kromStoryboard,
            previewSrc: kromStoryboardPreview,
            alt: 'Storyboard for the Studio Krom concept'
          }
        ],
        body: 'I helped plan and run interviews about what interrupts people’s concentration. We used those conversations to map the moment someone tries to pick up where they left off. That became the starting point for Center’s menu, which opens over the work already on screen.'
      },
      {
        heading: 'Help people choose a tool',
        media: [
          {
            id: 'krom-guidelines',
            title: 'Design guidelines',
            summary: 'The accessibility decisions that guided the interface.',
            src: kromGuidelines,
            alt: 'Studio Krom design guidelines'
          }
        ],
        body: 'I designed the menu and built it in React. Hovering over an icon reveals what the tool does, so people can explore their options before choosing one. I tested whether people could find the tool they wanted and used their feedback to clarify the controls.'
      }
    ],
    outcome: {
      heading: 'A working extension interface for Studio Krom',
      body: 'We delivered an interactive prototype, design guidelines and a working React front end for the Chrome extension. Center won Best Digital Accessibility Concept.'
    }
  },
  hulan: {
    id: 'hulan',
    feature: {
      title: 'Winkel Wijs gameplay',
      summary: 'Watch a round from choosing a level in the aisle to counting out coins at the checkout.',
      video: hulanGameplay,
      poster: hulanPoster
    },
    introduction: 'In Winkel Wijs, children practise maths by shopping for groceries. Our team built the game for Hulan to help children with learning disabilities. I designed the supermarket’s visuals and interactions to hold their attention while they counted out coins.',
    metaItems: [
      { label: 'Role', value: 'Visual and interaction design' },
      { label: 'Team', value: 'Team project' },
      { label: 'Tools', value: 'Unity, The Pillo, Apple TV' }
    ],
    story: [
      {
        heading: 'Give players a reason to do the maths',
        media: [
          {
            id: 'hulan-paper-prototype',
            title: 'Paper prototype',
            src: paperPrototype,
            previewSrc: paperPrototypePreview,
            allowZoom: true,
            alt: 'A cardboard shopping basket beside price tags, numbered tiles, and handwritten feedback cards.',
            summary: 'The basket, price tags and feedback cards let us walk through a turn and decide when the game should respond.'
          }
        ],
        body: 'A child spots something they want to buy. Working out what to pay is how they get it. I made a cardboard version of the shop so our team could play through that exchange and discuss it with Hulan. In the digital game, children count out coins using The Pillo, a pressure-sensitive pillow that doubles as a game controller.'
      },
      {
        heading: 'Make the supermarket somewhere children want to play',
        media: [
          {
            id: 'hulan-moodboard',
            title: 'Visual direction moodboard',
            src: moodboard,
            previewSrc: moodboardPreview,
            allowZoom: true,
            alt: 'Scenes from games and TV shows grouped by gameplay, camera view and task feedback, alongside photos of supermarket aisles, price labels and euro coins.',
            summary: 'Game and TV references helped me explore what would hold a child’s attention. Supermarket signs, shelves and euro coins grounded the game in a shop they might recognise.'
          }
        ],
        body: 'I studied how games and children’s TV use colour, movement and sound to hold attention. I brought those ideas into a familiar Dutch supermarket, keeping prices easy to spot as the checkout reacted to each coin. In an early playtest, music and sound drew children in, though some needed help connecting the coins to the total.'
      }
    ],
    outcome: {
      heading: 'A learning game children enjoyed playing',
      body: 'We developed Winkel Wijs into a complete educational game for Hulan. During playtesting, children with learning disabilities enjoyed the experience and grew familiar with the gameplay after a few rounds.'
    }
  },
  heijmans: {
    id: 'heijmans',
    feature: {
      id: 'heijmans-ui-sketches',
      title: 'Early interface sketches',
      summary: 'I sketched what each player needed from the interface while looking around the room. For the hider, that meant seeing where an object would go before placing it. For the seeker, it meant knowing where to look next.',
      src: heijmansUiSketches,
      previewSrc: heijmansUiSketchesPreview,
      alt: 'Hand-drawn phone screens for choosing a role, placing an egg or trap, searching in AR and viewing a collection or leaderboard.',
      allowZoom: true
    },
    introduction: 'I helped design and develop HeijdAR for Heijmans, a shared AR game where players hide virtual objects for each other to find. Looking for a good hiding spot gives players a reason to scan different rooms. Those scans could help maintenance teams see where the building has changed since construction.',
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
        heading: 'Keep a round moving',
        media: [
          {
            id: 'heijmans-scoring-flow',
            title: 'A round from both players’ perspectives',
            summary: 'I mapped the hider’s and seeker’s paths side by side to show how one player’s choice of hiding spot shapes the other’s search. I marked where each would earn points along the way.',
            src: heijmansScoringFlow,
            previewSrc: heijmansScoringFlowPreview,
            alt: 'Flowchart branching at role selection. The hider recognises or maps a room and places a crate. The seeker follows the radar, finds the crate and scans it. Highlighted steps show proposed rewards.',
            allowZoom: true
          }
        ],
        body: 'I wanted a round to feel as quick to pick up as hide-and-seek. The challenge was guiding players through the steps their phones needed to recognise the same space. I mapped each turn from both sides and designed the prompts around what players wanted to do next, so they could learn how to play as they went.'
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
