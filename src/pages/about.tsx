import AboutOurMissionSmall from "../assets/images/image-about-our-mission-small.webp";
import AboutOurMissionLarge from "../assets/images/image-about-our-mission-large.webp"; 
import BeyondThePlateImageSmall from "../assets/images/image-about-beyond-the-plate-small.webp";
import BeyondThePlateImageLarge from "../assets/images/image-about-beyond-the-plate-large.webp";
import ArrowBullet from "../assets/images/icon-bullet-point.svg";
import ReadyToCook from "../components/ready-to-cook";

function AboutPage() {
  const ulStyle = {
    listStyleType: 'disc', // remove bullets
    padding: '10px'
  };

  return ( 
    <>
    <section id="content-section" className="flex flex-col gap-10 pr-4 pl-4 pt-10 pb-21">
      <div id="text-and-image-section" className="flex flex-col p-0 gap-6">
        <div id="title-container" className="w-fit pr-1.5 pl-1.5 pt-0.5 pb-0.5 rounded-md bg-orange-500 text-neutral-900">
          <span id="title">Our mission</span>
        </div>

        <h2 id="subtitle">
          Help more people cook nourishing meals, more often.
        </h2>

        <div id="description" className="flex flex-col gap-4 text-neutral-800">
          <p id="description-1">Healthy Recipe Finder was created to prove that healthy 
          eating can be convenient, affordable, and genuinely delicious.</p>
          
          <p id="description-2">We showcase quick, whole-food dishes that anyone can master—no 
          fancy equipment, no ultra-processed shortcuts—just honest 
          ingredients and straightforward steps.</p>
        </div>
      </div>
 
      <picture id="our-mission-image" className="block aspect-3/2 w-full object-cover opacity-100 roundeds-md">
        <source className="opacity-100 w-full" media="(min-width: 768px)" srcSet={AboutOurMissionLarge} />
        <img
          src={AboutOurMissionSmall}
          alt="About Our Mission"
        />      
      </picture>
    </section>
    
    {/* Why we exist section */}

    <section id="why-we-exist-section" className="flex flex-col gap-10 px-4 pt-10 pb-21">
      <div id="why-we-exist-title" className="flex flex-col p-0 gap-1.5">
        <h2>
          Why we exist
        </h2>

        <div id="why-we-exist-content" className="flex flex-col gap-4 text-neutral-800">
          <div id="why-we-exist-item-1" className="flex gap-5">
            <div id="why-we-exist-item-1-arrow" className="w-8 h-8 shrink-0">
              <img src={ArrowBullet} alt="" aria-hidden="true" />
            </div>
            <div id="why-we-exist-item-1-text">
              <h4 id="why-we-exist-item-1-heading">Cut through the noise.</h4>
                <div id="why-we-exist-item-1-description">
                  The internet is bursting with recipes, yet most busy cooks 
                  still default to take-away or packaged foods. We curate a 
                  tight collection of fool-proof dishes so you can skip the 
                  scrolling and start cooking.
                </div>
            </div>
          </div>
          <div id="why-we-exist-item-2" className="flex gap-5">
            <div id="why-we-exist-item-2-arrow" className="w-8 h-8 shrink-0">
              <img src={ArrowBullet} alt="" aria-hidden="true" />
            </div>
            <div id="why-we-exist-item-2-text">
              <h4 id="why-we-exist-item-2-heading">Empower home kitchens.</h4>
              <div id="why-we-exist-item-2-description">
                When you control what goes into your meals, you control how 
                you feel. Every recipe is built around unrefined ingredients 
                and ready in about half an hour of active prep.
              </div>
            </div>
          </div>
          <div id="why-we-exist-item-3" className="flex gap-5">
            <div id="why-we-exist-item-3-arrow" className="w-8 h-8 shrink-0">
              <img src={ArrowBullet} alt="" aria-hidden="true" />
            </div>
            <div id="why-we-exist-item-3-text">
              <h4 id="why-we-exist-item-3-heading">Make healthy look good.</h4>
              <div id="why-we-exist-item-3-description">
                High-resolution imagery shows you exactly what success looks 
                like—because we eat with our eyes first, and confidence matters.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

{/* Our food philosophy section */}
  
    <section id="main-section" className="flex flex-col items-start gap-10 py-12 px-4 text-neutral-800">
      <h2>
        Our food philosophy
      </h2>

      <div id="main-container" className="flex flex-col gap-4">
        <div id="item-container-1" className="flex gap-5">
          <div id="item-container-1-arrow" className="w-8 h-8 shrink-0">
            <img src={ArrowBullet} alt="" aria-hidden="true" />
          </div>
          <div id="item-container-1-text" className="flex flex-1 flex-col items-start p-0 gap-3">
            <h4 id="item-container-1-title">Whole ingredients first.</h4>
              <div id="item-container-1-description">
                <p>Fresh produce, grains, legumes, herbs, and quality fats form the backbone of every recipe.</p>
              </div>
          </div>
        </div>
        <div id="item-container-2" className="flex gap-5">
          <div id="item-container-2-arrow" className="w-8 h-8 shrink-0">
            <img src={ArrowBullet} alt="" aria-hidden="true" />
          </div>
          <div id="item-container-2-text" className="flex flex-1 flex-col items-start p-0 gap-3">
            <h4 id="item-container-2-title">Flavor without compromise.</h4>
            <div id="item-container-2-description">
              <p>Spices, citrus, and natural sweetness replace excess salt, sugar, and additives.</p>
            </div>
          </div>
        </div>
        <div id="item-container-3" className="flex gap-5">
          <div id="item-container-3-arrow" className="w-8 h-8 shrink-0">
            <img src={ArrowBullet} alt="" aria-hidden="true" />
          </div>
          <div id="item-container-3-text" className="flex flex-1 flex-col items-start p-0 gap-3">
            <h4 id="item-container-3-title">Respect for time.</h4>
            <div id="item-container-3-description">
              <p>Weeknight meals should slot into real schedules; weekend cooking can be leisurely but never wasteful.</p>
            </div>
          </div>
        </div>
        <div id="item-container-4" className="flex gap-5">
          <div id="item-container-4-arrow" className="w-8 h-8 shrink-0">
            <img src={ArrowBullet} alt="" aria-hidden="true" />
          </div>
          <div id="item-container-4-text" className="flex flex-1 flex-col items-start p-0 gap-3">
            <h4 id="item-container-4-title">Sustainable choices.</h4>
            <div id="item-container-4-description">
              <p>Short ingredient lists cut down on food waste and carbon footprint, while plant-forward dishes keep things planet-friendly.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Beyond the plate section */}
  
    <section id="beyond-the-plate-section" className="flex flex-col items-start gap-8 py-12 px-4">
      <div id="beyond-the-plate-text" className="flex flex-col items-start p-0 gap-5">
        <div id="beyond-the-plate-title">
          <h2>Beyond the plate</h2>
          </div>

        <div id="beyond-the-plate-description-container" className="flex flex-col justify-center items-center p-0 gap-3 text-neutral-800">
          <div id="beyond-the-plate-description">
            We believe food is a catalyst for community and well-being. By sharing approachable recipes, we hope to:
          </div>
          <div id="beyond-the-plate-description-list">
            <ul style={ulStyle}>
              <li>Encourage family dinners and social cooking.</li>
              <li>Reduce reliance on single-use packaging and delivery waste.</li>
              <li>Spark curiosity about seasonal produce and local agriculture.</li>
            </ul>
          </div>
        </div>
      </div>
      <div id="beyond-the-plate-image" className="w-full flex justify-center">
        <picture className="block aspect-3/2 w-full object-cover opacity-100 roundeds-md">
          <source className="opacity-100 w-full" media="(min-width: 768px)" srcSet={BeyondThePlateImageLarge} />
          <img
            src={BeyondThePlateImageSmall}
            alt="Beyond the plate."
          />
        </picture>


      </div>
    </section>
  
    <div className="flex flex-colcontainer px-4 gap-2.5">
      <ReadyToCook />
    </div>
  </>
  );
}

export default AboutPage;