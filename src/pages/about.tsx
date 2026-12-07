import AboutOurMissionSmall from "../assets/images/image-about-our-mission-small.webp";
// import AboutOurMissionLarge from "../assets/images/image-about-our-mission-large.webp"; 
import ArrowBullet from "../assets/images/icon-bullet-point.svg";
import ReadyToCook from "../components/ready-to-cook";

function AboutPage() {
  const ulStyle = {
    listStyleType: 'disc', // remove bullets
    padding: '10px'
  };

  return ( 
    <>
    <div className="flex-col gap-10 pr-4 pl-4 pt-10 pb-21">
      <div className="flex-col p-0 gap-1.5">
        <div className="w-fit pr-1.5 pl-1.5 pt-0.5 pb-0.5 rounded-md bg-orange-500 text-neutral-900">
          Our mission
        </div>

        <h1>
          Help more people cook nourishing meals, more often.
        </h1>

        <div className="flex-col gap-4 text-neutral-800">
          <p>Healthy Recipe Finder was created to prove that healthy 
          eating can be convenient, affordable, and genuinely delicious.</p>
          
          <p>We showcase quick, whole-food dishes that anyone can master—no 
          fancy equipment, no ultra-processed shortcuts—just honest 
          ingredients and straightforward steps.</p>
        </div>
      </div>
 
      <img
        src={AboutOurMissionSmall}
        alt="About Our Mission"
        className="rounded-md"
      />
    </div>
    
    {/* Why we exist section */}

    <div className="flex-col gap-10 pr-4 pl-4 pt-10 pb-21">
      <div className="flex-col p-0 gap-1.5">
        <h1>
          Why we exist
        </h1>

        <div className="flex-col gap-4 text-neutral-800">
          <div className="flex">
            <div className="w-32 h-32">
              <img src={ArrowBullet} alt="Arrow Bullet" />
            </div>
            <div>
              <h2>Cut through the noise.</h2>
                <div>
                  The internet is bursting with recipes, yet most busy cooks 
                  still default to take-away or packaged foods. We curate a 
                  tight collection of fool-proof dishes so you can skip the 
                  scrolling and start cooking.
                </div>
            </div>
          </div>
          <div className="flex">
            <div className="w-32 h-32">
              <img src={ArrowBullet} alt="Arrow Bullet" />
            </div>
            <div>
              <h2>Empower home kitchens.</h2>
              <div>
                When you control what goes into your meals, you control how 
                you feel. Every recipe is built around unrefined ingredients 
                and ready in about half an hour of active prep.
              </div>
            </div>
          </div>
          <div className="flex">
            <div className="w-32 h-32">
              <img src={ArrowBullet} alt="Arrow Bullet" />
            </div>
            <div>
              <h2>Make healthy look good.</h2>
              <div>
                High-resolution imagery shows you exactly what success looks 
                like—because we eat with our eyes first, and confidence matters.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

{/* Our food philosophy section */}
  
    <div className="flex-col gap-10 pr-4 pl-4 pt-10 pb-21">
      <div className="flex-col p-0 gap-1.5">
        <h1>
          Our food philosophy
        </h1>

        <div className="flex-col gap-4 text-neutral-800">
          <div className="flex">
            <div className="w-32 h-32">
              <img src={ArrowBullet} alt="Arrow Bullet" />
            </div>
            <div>
              <h2>Whole ingredients first.</h2>
                <div>
                  Fresh produce, grains, legumes, herbs, and quality fats form the 
  backbone of every recipe.
                </div>
            </div>
          </div>
          <div className="flex">
            <div className="w-32 h-32">
              <img src={ArrowBullet} alt="Arrow Bullet" />
            </div>
            <div>
              <h2>Flavor without compromise.</h2>
              <div>
                Spices, citrus, and natural sweetness replace excess salt, sugar, 
  and additives.
              </div>
            </div>
          </div>
          <div className="flex">
            <div className="w-32 h-32">
              <img src={ArrowBullet} alt="Arrow Bullet" />
            </div>
            <div>
              <h2>Respect for time.</h2>
              <div>
                Weeknight meals should slot into real schedules; weekend cooking 
  can be leisurely but never wasteful.
              </div>
            </div>
          </div>
          <div className="flex">
            <div className="w-32 h-32">
              <img src={ArrowBullet} alt="Arrow Bullet" />
            </div>
            <div>
              <h2>Sustainable choices.</h2>
              <div>
                Short ingredient lists cut down on food waste and carbon footprint, 
  while plant-forward dishes keep things planet-friendly.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

{/* Beyond the plate section */}
  
    <div className="flex-col gap-10 pr-4 pl-4 pt-10 pb-21">
      <div className="flex-col p-0 gap-1.5">
        <h1>
          Beyond the plate
        </h1>

        <div className="flex-col gap-4 text-neutral-800">
          <div>
            We believe food is a catalyst for community and well-being. 
  By sharing approachable recipes, we hope to:
          </div>
          <div>
            <ul style={ulStyle}>
              <li>Encourage family dinners and social cooking.</li>
              <li>Reduce reliance on single-use packaging and delivery waste.</li>
              <li>Spark curiosity about seasonal produce and local agriculture.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  
    <div className="container px-4">
      <ReadyToCook />
    </div>
  </>
  );
}

export default AboutPage;