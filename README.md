# Critterpedia

Discover an animal each day with real wildlife photos, short videos, science activities, and a quiz. Collect passport stamps, follow rescue stories, or spend a week exploring a favorite species.

## Ask More

Open **Ask More** on Today, an animal page, any mission step, Creature Week or one of the four rescue stories. Type a question or tap a starter. For example, try [the axolotl demo](https://neeliemarmarchi.github.io/Critterpedia/#ask/axolotl) and ask “What if an axolotl had tiny gills?”

The offline prototype looks for matching clues in the selected lesson. Simple rules give five creativity points the first time you imagine a change, make a comparison or invent a test for each animal. Passport shows the total separately from stamps. Repeating the same kind of question earns no extra points for that animal.

This is a mock. It cannot judge originality. The app processes the question in the browser and keeps only the earned animal and question category in local storage. It never sends the text to a model. The preview function in app.js is where a future model could interpret the question, explain what makes an idea creative and use a checked source to answer or admit uncertainty.

## Explore and Passport

Start with five animal missions. Tap a purple-gray card with a lock to see its unlock goal. Passport counts each animal once and shows progress toward three milestones.

| Animal count | Unlock |
| --- | --- |
| 5 | Tier 1 adds five missions |
| 10 | Tier 2 opens the world map with one animal in each of seven regions |
| 15 | Tier 3 opens a second animal in each region |

Open the world map from Passport, Today or Explore. Tap **Start mission** for three facts, a wildlife clip, a science question and a quiz. Tap **Collect stamp** after a correct answer. All 24 animals have a full mission and seven weekly activities. After five map stamps, choose **Another animal** to switch picks in the same region. There are 24 animal stamps in all. Weekly activities and rescue badges are separate.

The map is a simplified illustration. Each recommendation highlights one place where the animal lives. Picks are curated in [world.js](world.js) with links to the source of each fact. The last pick is saved in the browser. No location access is needed.

## Explore in 3D

Collect a stamp after the quiz, then tap **Explore in 3D**. A collected stamp in Passport opens the animal’s page so you can return anytime. Earlier stamps still count.

- Drag the joystick to move. Drag the scenery to look around, or tap the curved arrows to turn. Swimmers have two more arrows for going up and down.
- Tap your animal, a neighbor or the landscape to hear or read a fact. **Discover** cycles through the facts. Each little habitat has three animal neighbors. The scale, terrain and movements are simplified for play.
- Use **Exit** or Escape to return. On a keyboard, move with the arrow keys or WASD and turn with Q and E.
- The 3D view needs WebGL. Its models are built from original shapes in `models.js` and `habitats.js` using a local copy of [Three.js](assets/three-license.txt). Lessons, videos and stamps work independently.
- **Sound effects** controls the big button pops and the chime for new stamps and rescue badges. **Minimal distractions** silences effects, skips confetti, and pauses automatic movement. Read-aloud is a separate control.

## Try it

Open `index.html` or serve this folder with a local static web server. No build step, API keys, or account are needed. For GitHub Pages choose **Deploy from a branch**, **main**, and **/ (root)**.

Favorites, display preferences, and passport progress are saved in the current browser. Read-aloud uses the device’s speech service. Videos stream on demand.

## Credits

The MIT license applies to the app code. Photographs, video clips, icons, and fonts retain their own licenses. Open **Grown-ups & credits** in the app for the original sources, contributor names, and license links. Photo metadata is in [photos.js](photos.js), and video credits and educational sources are in [creatures.js](creatures.js) and [lessons.js](lessons.js). The rescue stories are short retellings of [public accounts](rescues.js). The empty-search illustration is an AI-generated cartoon.
