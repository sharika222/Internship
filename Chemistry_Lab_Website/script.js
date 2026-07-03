const members = [
  {
    id: "jiten",
    num: "01",
    sym: "JA",
    name: "Jiten Ashrith Peerubandi",
    reg: "Regd. No. 2023001682",
    role: "Experiment Logic & VR Interaction",
    color: "c-jiten",
    stack: ["Unity 6","C#","XR Toolkit","OpenXR","URP","Git/GitHub"],
    stats: [ {v:"2", l:"Experiments Owned"}, {v:"8", l:"Challenges Resolved"}, {v:"4", l:"Solutions Compared"} ],
    quote: "\u201cJoining a project already under development meant understanding the existing architecture before adding new functionality.\u201d",
    work: [
      { t:"Flame Test Experiment", d:"Owned the full workflow end to end — set up apparatus and interactions, implemented experiment logic, and managed progression from start to completion. Integrated the finished module into the existing Unity project and ran full workflow testing. (The flame particle effect itself was built by a teammate; Jiten's part was the experiment logic and integration.)" },
      { t:"pH Testing Experiment — 4 solutions", d:"Built dip-and-observe pH testing across Sodium Hydroxide (NaOH), lemon juice, distilled water and dilute Hydrochloric Acid. Covers pickup of pH paper via VR interaction, dipping into the selected solution, colour-change reaction triggering, and a compare view across acidic / neutral / basic results. Architected so new chemicals and pH values can be added later without reworking the system." },
      { t:"VR Interaction Improvements", d:"Reworked XR Grab Interactable setup and controller/object handling, reconfigured the XR Interaction Manager, and tightened grab-and-release behaviour across experiments to improve overall usability." },
      { t:"Liquid Visualization Research", d:"Investigated six approaches — Shader Graph, fill shaders, fake liquid simulation, particle-based fluids, Obi Fluid, and mesh deformation — weighing performance against implementation complexity. Selected a shader-based solution for the current phase and documented particle-based simulation as future work." },
      { t:"Chemical Reaction Visualization", d:"Designed the visual language for reactions: colour transitions, liquid-level changes, particle effects, smoke effects, reaction timing and general visual feedback cues." },
      { t:"Project Integration", d:"Folded new experiment modules into the existing project while preserving compatibility with the XR Interaction Toolkit, URP, existing prefabs, scene hierarchy and overall project architecture." },
      { t:"Version Control", d:"Used Git/GitHub throughout — pulling latest changes, resolving merge conflicts, recovering overwritten work, and keeping local and remote repositories consistent across the team." },
      { t:"Experiment Integration", d:"Integrated new experiments into the existing project by connecting scripts, updating prefabs, configuring scene hierarchy, and ensuring compatibility with the existing architecture." },
      { t:"Testing", d:"Performed testing across VR interactions, experiment workflows, chemical reactions, Unity version migration, object interactions, package compatibility, and overall project stability." }
    ],
    challenges: [
      { p:"Flame Test implementation bugs", s:"Frequent NullReferenceExceptions and an editor that froze during testing; traced errors via the Unity Console, reassigned missing GameObject/component references in the Inspector, tested incrementally to isolate the freeze, and scripted the particle system's Start Color so each chemical produced a distinct flame colour." },
      { p:"Unity 2022 → Unity 6 migration (round 1)", s:"Some particle systems and references didn't migrate cleanly, causing missing effects and broken components. Verified packages/dependencies, reconfigured affected particle systems, reassigned missing references, then re-tested every VR interaction and experiment." },
      { p:"Git merge conflicts", s:"A pull from the main repo overwrote local work — the NaOH experiment implementation and scene changes disappeared and prefab references shifted. Learned branching strategy, used Git history to recover prior commits, and improved the team's merge workflow." },
      { p:"XR Toolkit configuration issues", s:"Interaction stopped working after project changes. Reconfigured the XR Origin, verified the XR Interaction Manager, fixed input bindings and corrected component references." },
      { p:"Cinemachine / URP compatibility", s:"Cinemachine-related dependencies broke VR functionality after removal. Investigated package dependencies, restored required components, and re-verified XR compatibility and camera setup." },
      { p:"Realistic liquid simulation", s:"The existing shader only worked for one predefined flask shape and couldn't simulate pouring. Explored Shader Graph, mesh animation, particle systems, Obi Fluid and hybrid approaches, and kept the lightweight shader for VR performance." },
      { p:"Integrating into a live collaborative codebase", s:"New features had to slot in without breaking existing functionality. Followed the existing architecture, tested each module independently, and validated scene compatibility." },
      { p:"Unity 2022 → Unity 6 migration (round 2, deeper pass)", s:"A second, more thorough migration pass surfaced further missing particle/VFX assets and material issues. Compared before/after behaviour, re-verified dependencies, and reasserted the value of backups before major engine upgrades." }
    ]
  },
  {
    id: "abhiram",
    num: "02",
    sym: "AB",
    name: "Abhiram",
    reg: "Immersive Interaction Track",
    role: "Apparatus & Experiment Design",
    color: "c-abhiram",
    stack: ["Unity","C#","Meta Quest","XR Toolkit","Blender","Visual Studio"],
    stats: [ {v:"3", l:"Experiments Built"}, {v:"4", l:"Challenges Resolved"}, {v:"5", l:"Core Features"} ],
    quote: "\u201cVR can significantly improve chemistry education by providing safe, interactive, accessible laboratory experiences.\u201d",
    work: [
      { t:"Flame Test", d:"Built the interactive flame test experiment for Meta Quest, covering apparatus setup and the interaction sequence a student follows to run the test." },
      { t:"Red Cabbage Indicator Test", d:"Implemented the acid/base colour-change experiment using red cabbage indicator as the visual cue, letting users dip the indicator into different solutions and observe the resulting colour shift." },
      { t:"Acid–Base Titration", d:"Simulated a controlled titration — gradual reagent addition, live colour/volume feedback, and endpoint detection — as the third and most involved experiment in the module." },
      { t:"VR Interaction Layer", d:"Delivered the general-purpose VR interaction system used across all three experiments, so grab, pour and observe behaviours stayed consistent between them." },
      { t:"Realistic Chemical Reactions", d:"Tuned reaction visuals (colour change, timing) so each experiment's outcome felt like a genuine chemical response rather than a scripted swap." },
      { t:"Interactive Apparatus & Modelling", d:"Used Blender alongside Unity to prepare and adjust lab apparatus models for correct scale and grab points in VR." },
      { t:"Instruction Boards & Completion Popups", d:"Built the in-scene instruction boards that guide a student through each experiment, plus the completion popups that confirm a successful run." }
    ],
    challenges: [
      { p:"VR interaction implementation", s:"Iterated on Meta Quest controller mappings and XR Toolkit setup until grab-and-manipulate behaviour felt reliable across all three experiments." },
      { p:"Trigger synchronization", s:"Interaction events were firing out of step with reaction and animation timing; realigned event ordering so visual feedback matched the action that caused it." },
      { p:"Liquid transfer simulation", s:"Worked through the pouring and transfer behaviour needed for titration and cabbage-indicator dipping, balancing visual believability against performance." },
      { p:"UI optimization", s:"Simplified the instruction boards and completion popups so they stayed readable and responsive without adding VR overhead." }
    ]
  },
  {
    id: "satwika",
    num: "03",
    sym: "SW",
    name: "Satwika",
    reg: "Rendering & Systems Track",
    role: "Shader Graph & Liquid Simulation",
    color: "c-satwika",
    stack: ["Unity 6","Shader Graph","URP","C#","Visual Studio"],
    stats: [ {v:"4", l:"Rendering Layers"}, {v:"5", l:"Modules Built"}, {v:"5", l:"Challenges Resolved"} ],
    quote: "\u201cA modular VR chemistry lab demonstrating realistic interactions through optimized shader-based liquid simulation rather than expensive fluid physics.\u201d",
    work: [
      { t:"System Architecture", d:"Structured the whole application into four layers — Environment (lab assets), Interaction (player input), Rendering (Glass + Liquid shaders) and Simulation (fill amount, pouring, transfer) — so equipment stayed modular and reusable." },
      { t:"Glass Shader", d:"Built a transparent URP Shader Graph combining a Fresnel effect, refraction approximation, alpha blending and configurable transparency. Exposed Base Color, Smoothness, Metallic, Transparency and Edge Highlight as Inspector properties so it could be reused across every piece of glassware, then iteratively debugged and optimized through testing on moving, scaling and interacting objects." },
      { t:"Liquid Shader", d:"Built the core liquid shader around Fill Amount, Object Height and a Remap node — comparing world position against fill amount to decide which pixels render as liquid. The shader responds to object rotation so liquid keeps reading as horizontal, with adjustable Surface Color, Foam, Rim and Wave parameters, refined through the same Inspector-driven, test-heavy iteration loop." },
      { t:"Beaker Liquid System", d:"Wrote a BeakerLiquid script that drives the fillAmount property through Material Property Blocks, clamped between 0 and 1, with additional scripts able to modify fill level live during an experiment." },
      { t:"Test Tube Liquid", d:"Solved a center-pivot origin problem specific to test tubes — introduced pivot corrections and object-height calculations, then debugged scaling issues until liquid placement read correctly at every fill level." }
    ],
    challenges: [
      { p:"Transparent rendering & shader clipping", s:"Tuned Fresnel and alpha-blend settings and render order to remove clipping artifacts on the glass shader." },
      { p:"Incorrect fill origin", s:"Added Object Height and Remap nodes to correctly map fill amount against world position instead of a fixed local origin." },
      { p:"Liquid escaping tilted containers", s:"Added tilt compensation so the liquid surface keeps reading as horizontal no matter how the container is rotated during pouring." },
      { p:"Scaling inconsistencies across equipment", s:"Calibrated fill-amount and pivot handling per object type — separately for beakers and test tubes — to make the system reusable across different glassware without per-object hacks." },
      { p:"Maintaining VR performance", s:"Chose and stuck with the shader-based liquid approach over full fluid physics, trading a degree of realism for stable VR frame rate — later logged as a deliberate scope decision rather than a limitation." }
    ]
  },
  {
    id: "sharika",
    num: "04",
    sym: "SK",
    name: "Sharika",
    reg: "Effects & Project Organization Track",
    role: "Particle Systems & Audio",
    color: "c-sharika",
    stack: ["Unity","C#","Particle System","Git","Visual Studio"],
    stats: [ {v:"7", l:"System Modules"}, {v:"2", l:"Particle Effects"}, {v:"3", l:"Challenges Resolved"} ],
    quote: "\u201cVirtual laboratories can effectively support chemistry education by providing safe, interactive and visually engaging experiments.\u201d",
    work: [
      { t:"Bunsen Burner Flame", d:"Built a realistic flame entirely with Unity's built-in Particle System — no external assets. Tuned emission rate, particle lifetime, velocity, colour-over-lifetime and size-over-lifetime until the flame held together convincingly at VR viewing distance." },
      { t:"Chemical Reaction Bubbles", d:"Created a water-bubble particle effect to represent chemical reactions in progress, using upward particle emission with varied size and lifetime to mimic gas evolution rising through liquid." },
      { t:"Powder Representation", d:"Implemented a visual representation for powdered chemicals used in experiments, giving solid reagents a distinct look from liquids." },
      { t:"Audio Integration", d:"Sourced downloaded audio clips and synchronized them with experiment events, so key actions had matching sound feedback." },
      { t:"Laboratory Environment & Hierarchy", d:"Designed the laboratory environment layout and organized the Unity project hierarchy — sorting scenes, prefabs and assets into a structure the rest of the team could work in." },
      { t:"Project Cleanup", d:"Removed unnecessary and unused assets, optimizing folder structure across the shared project to keep it lightweight and easy to navigate." },
      { t:"Testing & Optimization", d:"Verified scene loading, validated particle effects, checked audio synchronization and user interaction, then ran performance testing after cleanup and regression testing after every new feature landed." }
    ],
    challenges: [
      { p:"Creating realistic flames", s:"Early flame attempts looked flat or artificial. Fine-tuned particle lifetime, shape, emission rate and colour gradients over multiple passes until the flame read as convincing fire rather than a generic particle burst." },
      { p:"Simulating rising bubbles", s:"Static or uniform bubbles didn't sell the idea of a reaction happening. Used randomized particle velocity, size variation and continuous emission to mimic natural, uneven gas evolution." },
      { p:"Project organization at scale", s:"A shared, growing Unity project had accumulated redundant assets and an inconsistent folder structure. Cleaned up unused files and enforced a consistent hierarchy the whole team could rely on, improving both performance and collaboration." }
    ]
  }
];

const tilesEl = document.getElementById('tiles');

const accentHex = {
  "c-jiten": "#ff8a3d",
  "c-abhiram": "#ff6f9c",
  "c-satwika": "#2af0d0",
  "c-sharika": "#c6a6ff"
};

function renderWork(items){
  return items.map(w => `<div class="work-item"><b>${w.t}.</b> ${w.d}</div>`).join('');
}
function renderChal(items){
  return items.map(c => `<div class="chal-item"><b>${c.p}</b><span class="sol"><b>Solution</b><br>${c.s}</span></div>`).join('');
}
function renderStats(stats, accent){
  return stats.map(s => `<div class="stat"><div class="v" style="color:${accent}">${s.v}</div><div class="l">${s.l}</div></div>`).join('');
}

members.forEach(m => {
  const tile = document.createElement('button');
  tile.className = `tile ${m.color}`;
  tile.dataset.open = "false";
  tile.innerHTML = `
    <span class="plus">+</span>
    <div class="num">${m.num}</div>
    <div class="sym">${m.sym}</div>
    <div class="full-name">${m.name}</div>
    <div class="track">${m.role}</div>
  `;

  const accent = accentHex[m.color];
  const panel = document.createElement('div');
  panel.className = 'panel';
  panel.innerHTML = `
    <div class="panel-inner">
      <div class="panel-head">
        <div>
          <h3>${m.name}</h3>
          <div class="role">${m.reg} · ${m.role}</div>
        </div>
        <div class="stack-badges">${m.stack.map(s=>`<span class="badge" style="--badge-c:${accent}">${s}</span>`).join('')}</div>
      </div>
      <div class="stat-strip">${renderStats(m.stats, accent)}</div>
      <p class="quote-line" style="border-left-color:${accent}">${m.quote}</p>
      <div class="cols">
        <div class="col work" style="--work-c:${accent}">
          <h4 style="color:${accent}">Contributions</h4>
          ${renderWork(m.work)}
        </div>
        <div class="col chal">
          <h4>Challenges &amp; Solutions</h4>
          ${renderChal(m.challenges)}
        </div>
      </div>
    </div>
  `;

  tile.addEventListener('click', () => {
    const isOpen = tile.dataset.open === "true";
    // close all
    document.querySelectorAll('.tile').forEach(t => t.dataset.open = "false");
    document.querySelectorAll('.panel').forEach(p => p.style.maxHeight = null);
    if(!isOpen){
      tile.dataset.open = "true";
      panel.style.maxHeight = panel.scrollHeight + "px";
      setTimeout(()=> tile.scrollIntoView({behavior:'smooth', block:'nearest'}), 80);
    }
  });

  tilesEl.appendChild(tile);
  tilesEl.appendChild(panel);
});

window.addEventListener('resize', () => {
  document.querySelectorAll('.tile[data-open="true"]').forEach(t=>{
    const p = t.nextElementSibling;
    p.style.maxHeight = p.scrollHeight + "px";
  });
});