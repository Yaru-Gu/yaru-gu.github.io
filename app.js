'use strict';
const projects = {
  "planning": {
    "category": "Motion planning · Python / ROS",
    "title": "Workspace-Based Motion Planning",
    "period": "2021–2022 · Simulation and physical-robot evaluation",
    "image": "assets/planning.webp",
    "alt": "Physical quadruped experiments on gravel and slate terrain",
    "caption": "Outdoor validation of the integrated motion-planning system.",
    "problem": "Generate executable motion on rough terrain while respecting leg reachability, body stability and terrain quality.",
    "contributions": [
      "Designed and implemented a workspace-based planner in Python/ROS. Body poses are selected before swing-leg footholds, using the cross-diagonal method under inverse-kinematic and static-stability constraints.",
      "Integrated existing elevation-mapping and multisensor state-estimation modules with the planner. Physical trials used an Intel RealSense D435i depth camera and IMU, together with an RPLidar A2M8.",
      "Compared planning behavior with a sampling-based approach in Gazebo and validated the integrated system on a physical quadruped."
    ],
    "results": [
      [
        "Body-pose feasibility",
        "Cross-diagonal planning found a valid CoM position in one iteration in the simulated step and rock tests; generated CoM positions satisfied static-stability and body-workspace constraints in the physical experiments."
      ],
      [
        "Simulation - step",
        "100% success versus 90% for the comparison planner on a 2.5 cm step."
      ],
      [
        "Simulation - rocks with gaps",
        "95% success at a 0.5 traversability threshold, versus 25% for the comparison planner after its threshold was raised to 0.7 (0% at 0.5)."
      ],
      [
        "Simulation - stairs and hills",
        "95% success on stairs and 90% on cauliflower hills; 20 trials per simulated terrain."
      ],
      [
        "Foothold quality and traversal",
        "Mean traversability was 0.88 versus 0.79 on the step and 0.88 versus 0.84 on rocks, with less variation. Step traversal was faster; average speeds on rocks were comparable."
      ],
      [
        "Physical indoor trials",
        "100% success on a 2.7 cm step; 90% crossing an 8 cm gap; 90% on a 15-degree slope followed by a 1.9 cm stair."
      ],
      [
        "Physical outdoor trials",
        "Traversed 2 m of gravel and slate terrain with integrated depth-camera, IMU and LiDAR perception and state estimation."
      ]
    ],
    "validation": "",
    "pipeline": [
      [
        "Terrain map + state estimate",
        "Depth mapping and visual / IMU / LiDAR estimation"
      ],
      [
        "Body-pose planning",
        "Static stability and inverse kinematics"
      ],
      [
        "Foot workspace + foothold search",
        "Reachability and terrain traversability"
      ],
      [
        "Body and foot commands",
        "Execution on the quadruped"
      ]
    ],
    "links": [
      [
        "Read published paper",
        "https://doi.org/10.1109/TIE.2023.3329255"
      ],
      [
        "Lab project page",
        "https://wp.mun.ca/romecola/mobile-robots/"
      ]
    ],
    "credit": "Research collaborator: Ting Zou. Published in IEEE Transactions on Industrial Electronics, 71(8), 9202–9211 (2024)."
  },
  "biquad": {
    "category": "Distributed control · Embedded integration",
    "title": "BiQuad Modular Robot Systems",
    "period": "2019–2026 · Physical research prototype",
    "image": "assets/biquad-tests.webp",
    "alt": "Four physical BiQuad quadrupedal locomotion experiments",
    "caption": "Quadrupedal validation on horizontal and inclined ferromagnetic surfaces and horizontal non-ferromagnetic surfaces.",
    "problem": "Enable common robotic modules to operate independently as bipeds and together as a quadruped, with different foot-contact constraints in each configuration.",
    "contributions": [
      "Led physical robot design and control-software development for four independently mobile bipedal modules that can be manually assembled into a quadruped.",
      "Developed hierarchical C++/ROS control on Raspberry Pi 4. Identical module software uses a configurable coordinator, ROS commands and completion-state feedback to synchronize motion.",
      "Integrated Dynamixel servo actuation and PID position control with UART-connected ESP32 peripheral execution for magnetic adhesion and motorized foot-joint switching."
    ],
    "results": [],
    "validation": "Bipedal locomotion was demonstrated on 0-, 30- and 90-degree ferromagnetic surfaces. Quadrupedal locomotion was demonstrated on 0- and 30-degree ferromagnetic surfaces and horizontal non-ferromagnetic surfaces.",
    "pipeline": [
      [
        "Cooperation layer",
        "One configured coordinator; ROS commands and feedback"
      ],
      [
        "Module layer",
        "Four Raspberry Pi 4 controllers; trajectories and position regulation"
      ],
      [
        "Dynamixel servos",
        "Joint actuation"
      ],
      [
        "ESP32 via UART",
        "Magnetic adhesion and foot-joint mechanisms"
      ]
    ],
    "links": [],
    "credit": "Research collaborators: Juan Sebastian Garcia and Ting Zou. Manuscript in preparation: A Modular Bipedal-Quadrupedal Reconfigurable Legged Climbing Robot System for Adaptive Inspection."
  },
  "go1": {
    "category": "State estimation · Learning-assisted robotics",
    "title": "Learning-Enhanced Go1 Odometry",
    "period": "2023–2024 · Simulation and physical Go1 evaluation",
    "image": "assets/go1-results.webp",
    "alt": "Physical Go1 experiments and comparison of Kalman-filter, learned-filter and ground-truth trajectories",
    "caption": "Laboratory and hallway evaluation. KF: basic Kalman filter; DLKF: learned contact-bias compensation; GT: ground truth.",
    "problem": "Reduce leg-odometry drift when foot slippage and other non-stationary contact effects violate a fixed-foot-contact assumption.",
    "contributions": [
      "Implemented C++/ROS leg odometry and developed LSTM contact-bias compensation within a Kalman-filter framework. Separate TensorFlow models use IMU and ground-reaction-force sequences for swing and stance phases.",
      "Collected physical Go1 data, retrained the models using Vicon ground truth, and deployed and evaluated the estimator in laboratory and hallway trials.",
      "Evaluated fusion of learned leg odometry with 2D LiDAR odometry in simulation, and mentored a master’s collaborator in neural-network development."
    ],
    "results": [
      [
        "64.93%",
        "Reported average reduction in per-axis translational MAE versus the basic Kalman filter across six Gazebo terrain scenarios."
      ],
      [
        "Physical Go1",
        "Vicon-supervised retraining and evaluation in laboratory and hallway trials."
      ]
    ],
    "validation": "The numerical improvement is from simulation, including stairs, blocks and hills. Physical-model retraining used flat-terrain data. LiDAR-fusion evaluation was conducted in simulation.",
    "pipeline": [
      [
        "IMU + encoders",
        "Kinematic and inertial leg odometry"
      ],
      [
        "IMU + GRF sequences",
        "Inputs to swing / stance LSTM models"
      ],
      [
        "Contact-bias compensation",
        "Learned correction of foot-contact estimates"
      ],
      [
        "Corrected state estimate",
        "Kalman-filter state estimation"
      ]
    ],
    "links": [
      [
        "Read published paper",
        "https://doi.org/10.1109/IROS58592.2024.10802731"
      ],
      [
        "Lab project page",
        "https://wp.mun.ca/romecola/mobile-robots/"
      ]
    ],
    "credit": "Research collaborators: Ze Liu and Ting Zou. Published at IEEE/RSJ IROS 2024, pp. 6832–6839."
  },
  "dfio": {
    "category": "Inertial odometry · Differentiable filtering",
    "title": "Differentiable Filtering for Inertial Odometry",
    "period": "2024–2026 · Offline pedestrian-dataset evaluation",
    "problem": "Train learned inertial measurements according to their effect on the filtered position estimate, beyond standalone measurement supervision.",
    "contributions": [
      "Developed a Python/PyTorch estimator combining learned three-dimensional displacement and diagonal measurement-covariance predictions with analytical error-state Kalman filtering.",
      "Refined the displacement and covariance output heads through differentiable measurement updates using posterior-position supervision, while keeping the pretrained temporal encoder frozen.",
      "Benchmarked against TLIO and performed component-wise ablations on held-out pedestrian trajectories."
    ],
    "results": [
      [
        "39.6%",
        "Lower mean one-second relative translation error versus TLIO on 15 held-out pedestrian trajectories."
      ],
      [
        "13.2%",
        "Lower mean absolute translation error versus TLIO on the same test set."
      ]
    ],
    "validation": "RTE-1s improved on all 15 held-out TLIO trajectories.",
    "pipeline": [
      [
        "Raw IMU measurements",
        "Input to analytical propagation and neural measurement prediction"
      ],
      [
        "Analytical ESKF propagation",
        "Predicted state and uncertainty"
      ],
      [
        "IncNet measurement model",
        "3D displacement and diagonal covariance"
      ],
      [
        "ESKF measurement update",
        "Filtered position; output-head refinement during training"
      ]
    ],
    "links": [],
    "credit": "Research collaborator: Ting Zou. Manuscript under review: Differentiable Filtering for Inertial Odometry."
  }
};
const paperFigures = {
  "planning": {
    "architecture": [
      [
        "planning-architecture",
        "Original motion-planning architecture: body orientation, body position, foothold selection and hardware feedback.",
        "Motion-planning paper · Fig. 1"
      ]
    ],
    "results": [
      [
        "planning-trials",
        "Physical quadruped stepping over a step, crossing a gap, and climbing a slope followed by a stair.",
        "Motion-planning paper · Fig. 11"
      ],
      [
        "planning-outdoor",
        "Physical quadruped traversing outdoor gravel and slate terrain.",
        "Motion-planning paper · Fig. 12"
      ]
    ]
  },
  "biquad": {
    "architecture": [
      [
        "biquad-architecture",
        "BiQuad hardware and electronics topology alongside cooperation, module and execution control layers.",
        "BiQuad manuscript · Fig. 2"
      ]
    ],
    "results": [
      [
        "biquad-biped-trials",
        "Bipedal module experiments on horizontal, 30-degree inclined and vertical ferromagnetic surfaces.",
        "BiQuad manuscript · Fig. 12 · Bipedal locomotion"
      ],
      [
        "biquad-results",
        "Quadrupedal prototype on horizontal and inclined ferromagnetic surfaces, a desktop and an ordinary floor.",
        "BiQuad manuscript · Fig. 14 · Quadrupedal locomotion"
      ]
    ]
  },
  "go1": {
    "architecture": [
      [
        "go1-architecture",
        "LSTM contact-bias prediction integrated with Kalman-filter leg odometry.",
        "IROS 2024 paper · Fig. 1"
      ]
    ],
    "results": [
      [
        "go1-simulation",
        "Foot-position error distributions for basic KF and DLKF over six simulated terrains.",
        "IROS 2024 paper · Fig. 5 · Simulation"
      ],
      [
        "go1-results",
        "Laboratory and hallway trials comparing basic KF, DLKF and ground truth.",
        "IROS 2024 paper · Fig. 8 · Physical Go1"
      ]
    ]
  },
  "dfio": {
    "architecture": [
      [
        "dfio-architecture",
        "Analytical ESKF propagation and learned displacement/covariance measurements, with backpropagation through the measurement update.",
        "DFIO manuscript · Fig. 1"
      ]
    ],
    "results": [
      [
        "dfio-results",
        "One-second relative translation errors and paired error differences on 15 held-out TLIO trajectories.",
        "DFIO manuscript · Fig. 3 · Offline evaluation"
      ],
      [
        "dfio-oxiod-results",
        "Planar x/y position and yaw on the held-out OxIOD sequence, comparing ground truth, DFIO, TLIO and open-loop RoNIN-IncNet.",
        "DFIO manuscript · Fig. 6 · OxIOD case study"
      ]
    ]
  }
};
const figureHTML = figures => '<div class="paper-figures">'+figures.map(([file,alt,caption])=>'<figure class="paper-figure figure-'+file+'"><a href="assets/papers/'+file+'.webp?v=4" target="_blank" rel="noopener noreferrer" aria-label="Open full-size figure: '+escapeHTML(caption)+'"><img src="assets/papers/'+file+'.webp?v=4" alt="'+escapeHTML(alt)+'"></a><figcaption><span>'+escapeHTML(caption)+'</span><span>Open full size</span></figcaption></figure>').join('')+'</div>';
const dialog=document.querySelector('#project-dialog');
const content=document.querySelector('#dialog-content');
let returnFocus=null;
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function openProject(key,updateHash=true){
 const p=projects[key];if(!p)return;
 returnFocus=document.activeElement;
 content.innerHTML='<div class="dialog-header"><p class="eyebrow">'+escapeHTML(p.category)+'</p><h2 id="dialog-title">'+escapeHTML(p.title)+'</h2><p>'+escapeHTML(p.period)+'</p></div>'+
 '<section class="case-section"><h3>Engineering problem</h3><p>'+escapeHTML(p.problem)+'</p></section>'+
 '<section class="case-section"><h3>My contribution</h3><ul>'+p.contributions.map(s=>'<li>'+escapeHTML(s)+'</li>').join('')+'</ul></section>'+
 '<section class="case-section"><h3>System architecture</h3>'+figureHTML(paperFigures[key].architecture)+'</section>'+
 '<section class="case-section"><h3>Validation and results</h3>'+figureHTML(paperFigures[key].results)+(p.results.length?'<ul class="result-summary">'+p.results.map(([a,b])=>'<li><strong>'+escapeHTML(a)+'</strong> — '+escapeHTML(b)+'</li>').join('')+'</ul>':'')+(p.validation?'<p class="case-note">'+escapeHTML(p.validation)+'</p>':'')+'</section>'+
 (p.links.length?'<div class="case-links">'+p.links.map(([a,b])=>'<a class="button secondary" href="'+b+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(a)+'</a>').join('')+'</div>':'')+
 '<p class="case-credit">'+escapeHTML(p.credit)+'</p>';
 if(!dialog.open)dialog.showModal();
 document.body.classList.add('modal-open');dialog.scrollTop=0;
 if(updateHash)history.replaceState(null,'','#'+key);
}
document.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>openProject(b.dataset.project)));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');if(projects[location.hash.slice(1)])history.replaceState(null,'','#work');returnFocus?.focus();});
const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('#nav-links');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open');}));
const initial=location.hash.slice(1);if(projects[initial])openProject(initial,false);
