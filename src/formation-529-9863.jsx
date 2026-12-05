import {sitePath} from './routes.js';
const imgRectangle1 = "./assets/ddab0f7c-e971-40ce-aea1-46db2da7c068.png";
const imgContainer = "./assets/20d569ef-5aff-4817-a050-774b29eb5df0.svg";
const imgTikTok = "./assets/da0ada90-04a0-49bf-b162-edd3c3544f82.png";
const imgYouTube = "./assets/2ac2813e-1453-447c-8caa-3d79e6fe037c.png";
const imgFacebook = "./assets/8534aa26-fa99-417e-9bd4-ed5b685bfb19.png";
const imgLinkedIn = "./assets/a3d18a94-00b7-410d-8783-8f1b0acc92b4.png";
const imgContainer1 = "./assets/2154345c-e7e6-4dc6-9dc4-2bb83d074d9d.svg";
const imgContainer2 = "./assets/ceb7957b-f630-4a67-bc92-2ea8c22f86f6.svg";
const imgContainer3 = "./assets/ca78fd07-4260-4c8b-98ea-640d5627b683.svg";
const imgContainer4 = "./assets/6655922b-00c8-4228-b6f3-962ab1dc28d9.svg";
const imgImage16 = "./assets/be95c4a4-68c1-48ef-9292-6f1bffb83850.png";
const imgImage19 = "./assets/f8f9ca57-e44c-40c0-b1c1-e21056dfacb4.png";
const imgImage21 = "./assets/d1c282d4-0888-4212-9068-368c4a593ce7.png";
const imgOverlayBlur = "./assets/97a8759c-889e-4873-8174-057bad20c6b0.png";
const imgTotalSales = "./assets/6dfee4de-0d08-4ebd-b1f7-bb0646dae4c4.png";
const imgContainer5 = "./assets/8e9ab8d2-97d8-4490-80ac-672e3dd0c53b.svg";

function Button({ className }) {
  return (
    <div className={className || "bg-[#4b2c20] content-stretch flex flex-col h-[45.6px] items-center justify-center px-[32px] py-[12px] relative rounded-[30px] w-[139.65px]"} data-node-id="33:668" data-name="Button">
      <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-medium justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="30:660">
        <p className="leading-[24px]">Candidater</p>
      </div>
    </div>
  );
}

function TopNavBar({ className }) {
  return (
    <div className={className || "backdrop-blur-[6px] bg-white border-[rgba(213,195,188,0.3)] border-b border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col items-start pb-px relative w-[1440px]"} data-node-id="523:13140" data-name="TopNavBar">
      <div className="h-[80px] relative shrink-0 w-full" data-node-id="495:3425" data-name="Container">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[46px] items-center px-[64px] relative size-full">
          <div className="h-[66px] relative shrink-0 w-[87px]" data-node-id="495:3426">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[80.93%] left-0 max-w-none top-[9.53%] w-full" src={imgRectangle1} />
            </div>
          </div>
          <div className="content-stretch flex items-center relative shrink-0" data-node-id="495:3427" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-bold justify-center leading-[0] relative shrink-0 text-[#543821] text-[24px] whitespace-nowrap" data-node-id="495:3428">
              <p className="leading-[31.2px]">ISEP-AT DIAMNIADIO</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-node-id="495:3429" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="495:3430" data-name="Link">
              <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-semibold justify-center leading-[0] relative shrink-0 text-[#51443f] text-[14px] tracking-[0.7px] whitespace-nowrap" data-node-id="495:3431">
                <p className="leading-[16.8px]">Accueil</p>
              </div>
            </div>
            <div className="border-[#7c572e] border-b-2 border-solid content-stretch flex flex-col items-start pb-[6px] relative shrink-0" data-node-id="495:3432" data-name="Link">
              <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-bold justify-center leading-[0] relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-[84px]" data-node-id="495:3433">
                <p className="leading-[16.8px]">Formations</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="495:3434" data-name="Link">
              <a href={sitePath("./actualites/")} className="[word-break:break-word] cursor-pointer flex flex-col font-['Public_Sans'] font-semibold justify-center leading-[0] relative shrink-0 text-[#51443f] text-[14px] tracking-[0.7px] whitespace-nowrap" data-node-id="495:3435">
                <p className="leading-[16.8px]">Actualités</p>
              </a>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="495:3436" data-name="Link">
              <a href={sitePath("./a-propos/")} className="[word-break:break-word] cursor-pointer flex flex-col font-['Public_Sans'] font-semibold justify-center leading-[0] relative shrink-0 text-[#51443f] text-[14px] tracking-[0.7px] whitespace-nowrap" data-node-id="495:3437">
                <p className="leading-[16.8px]">A propos</p>
              </a>
            </div>
            <a href={sitePath("./contact/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0" data-node-id="495:3438" data-name="Link">
              <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-semibold justify-center leading-[0] relative shrink-0 text-[#51443f] text-[14px] text-left tracking-[0.7px] whitespace-nowrap" data-node-id="495:3439">
                <p className="leading-[16.8px]">Contact</p>
              </div>
            </a>
          </div>
          <div className="content-stretch flex gap-[27.65px] items-center pr-[3.64px] relative shrink-0" data-node-id="495:3440" data-name="Container">
            <div className="bg-[#eee] content-stretch flex h-[42px] items-center px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-node-id="495:3441" data-name="Background">
              <div className="relative shrink-0 size-[18px]" data-node-id="495:3442" data-name="Container">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer} />
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip pb-[11.59px] pt-[11px] px-[12px] relative shrink-0 w-[128px]" data-node-id="495:3444" data-name="Input">
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="495:3445" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-normal justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[16px] w-full" data-node-id="495:3446">
                    <p className="leading-[normal]">Rechercher...</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col h-[57.59px] items-start justify-center pb-[5.99px] pt-[6px] relative shrink-0" data-node-id="495:3447" data-name="Button:css-transform">
              <Button className="flex h-[45.6px] items-center justify-center relative shrink-0 w-[139.65px]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TechnologiesSection({ className }) {
  return (
    <div className={className || "bg-[#4b2a1a] content-stretch flex flex-col items-start overflow-clip pb-[64px] pt-[63px] px-[64px] relative w-[1444px]"} data-node-id="344:1349" data-name="Technologies Section">
      <div className="content-stretch flex flex-col gap-[64.01px] items-start max-w-[1280px] relative shrink-0 w-full" data-node-id="135:7274" data-name="Container">
        <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="135:7275" data-name="Heading 2">
          <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[48px] text-center text-white whitespace-nowrap" data-node-id="135:7276">
            <p className="leading-[57.6px]">Stack Technologique</p>
          </div>
        </div>
        <div className="content-stretch flex gap-[16px] items-start justify-center relative shrink-0 w-full" data-node-id="135:7277" data-name="Container">
          <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="135:7278" data-name="Overlay+Border">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="135:7279">
              <p className="leading-[24px]">React.js</p>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="135:7280" data-name="Overlay+Border">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="135:7281">
              <p className="leading-[24px]">Tailwind CSS</p>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="135:7282" data-name="Overlay+Border">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="135:7283">
              <p className="leading-[24px]">Figma</p>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="135:7284" data-name="Overlay+Border">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="135:7285">
              <p className="leading-[24px]">Flutter</p>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="135:7286" data-name="Overlay+Border">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="135:7287">
              <p className="leading-[24px]">TypeScript</p>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="135:7288" data-name="Overlay+Border">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="135:7289">
              <p className="leading-[24px]">Next.js</p>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="135:7290" data-name="Overlay+Border">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="135:7291">
              <p className="leading-[24px]">Node.js</p>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="135:7292" data-name="Overlay+Border">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="135:7293">
              <p className="leading-[24px]">Three.js</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MainFooterBody({ className }) {
  return (
    <div className={className || "bg-[#321607] h-[1155px] overflow-clip relative w-[1440px]"} data-node-id="260:504" data-name="Main Footer Body">
      <div className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid gap-x-[64px] gap-y-[64px] grid grid-cols-[repeat(12,minmax(0,1fr))] grid-rows-[_304px] left-0 pb-[65px] px-[64px] right-0 top-[64px]" data-node-id="261:373" data-name="Logo & Branding Section">
        <div className="col-[1/span_5] justify-self-stretch relative row-1 self-start shrink-0" data-node-id="261:374" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start relative size-full">
            <div className="content-stretch flex gap-[21px] items-center px-[8px] relative shrink-0 w-[467px]" data-node-id="261:375" data-name="Container">
              <div className="content-stretch flex h-[72px] items-center justify-center p-[4px] relative rounded-[18px] shrink-0 w-[97px]" data-node-id="261:376" data-name="Background">
                <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[18px]">
                  <div className="absolute bg-white inset-0 rounded-[18px]" />
                  <div className="absolute inset-0 overflow-hidden rounded-[18px]">
                    <img alt="" className="absolute h-[80.93%] left-0 max-w-none top-[9.53%] w-full" src={imgRectangle1} />
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-[rgba(255,255,255,0)] h-[64px] left-0 rounded-[8px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-1/2 w-[47.42px]" data-node-id="261:377" data-name="Overlay+Shadow" />
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[380px]" data-node-id="261:379" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:380" data-name="Heading 3">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[36px] text-white tracking-[-2.4px] whitespace-nowrap" data-node-id="261:381">
                    <p className="leading-[39px] mb-0">ISEP AMADOU</p>
                    <p className="leading-[39px]">TRAORÉ</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:382" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#efbd8b] text-[14px] tracking-[0.7px] whitespace-nowrap" data-node-id="261:383">
                    <p className="leading-[14px]">Excellence • Innovation • Professionnalisation</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start max-w-[448px] pt-[16px] relative shrink-0 w-full" data-node-id="261:384" data-name="Margin">
              <div className="content-stretch flex flex-col items-start max-w-[448px] relative shrink-0 w-full" data-node-id="261:385" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.6)] w-full" data-node-id="261:386">
                  <p className="leading-[26px] mb-0">{`Institut Supérieur d'Enseignement Professionnel, une`}</p>
                  <p className="leading-[26px] mb-0">{`institution d'élite dédiée à l'ingénierie et aux technologies`}</p>
                  <p className="leading-[26px]">avancées, façonnant le paysage industriel africain.</p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-full" data-node-id="261:387" data-name="Margin">
              <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="261:388" data-name="Container">
                <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.03)] border border-[rgba(200,154,107,0.1)] border-solid content-stretch flex items-center justify-center p-px relative rounded-[12px] shrink-0 size-[48px]" data-node-id="261:389" data-name="Link">
                  <div className="relative shrink-0 size-[20px]" data-node-id="529:7652" data-name="TikTok">
                    <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgTikTok} />
                  </div>
                </div>
                <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.03)] border border-[rgba(200,154,107,0.1)] border-solid content-stretch flex items-center justify-center p-px relative rounded-[12px] shrink-0 size-[48px]" data-node-id="261:392" data-name="Link">
                  <div className="relative shrink-0 size-[20px]" data-node-id="529:7686" data-name="YouTube">
                    <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgYouTube} />
                  </div>
                </div>
                <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.03)] border border-[rgba(200,154,107,0.1)] border-solid content-stretch flex items-center justify-center p-px relative rounded-[12px] shrink-0 size-[48px]" data-node-id="261:395" data-name="Link">
                  <div className="relative shrink-0 size-[20px]" data-node-id="529:7750" data-name="Facebook">
                    <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgFacebook} />
                  </div>
                </div>
                <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.03)] border border-[rgba(200,154,107,0.1)] border-solid content-stretch flex items-center justify-center p-px relative rounded-[12px] shrink-0 size-[48px]" data-node-id="261:398" data-name="Link">
                  <div className="relative shrink-0 size-[20px]" data-node-id="529:7717" data-name="LinkedIn">
                    <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgLinkedIn} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-[6/span_7] justify-self-stretch relative row-1 self-start shrink-0" data-node-id="261:401" data-name="Newsletter Section">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center pb-[59.8px] pt-[59.82px] relative size-full">
            <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.03)] border border-[rgba(200,154,107,0.1)] border-solid content-stretch flex gap-[31.99px] items-center p-[33px] relative rounded-[8px] shrink-0 w-full" data-node-id="261:402" data-name="Overlay+Border+OverlayBlur">
              <div className="flex-[1_0_0] min-w-px relative" data-node-id="261:403" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[7.095px] items-start relative size-full">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:404" data-name="Heading 4">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[24px] text-white w-full" data-node-id="261:405">
                      <p className="leading-[33.6px]">Restez informé</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pb-[0.685px] relative shrink-0 w-full" data-node-id="261:406" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.6)] w-full" data-node-id="261:407">
                      <p className="leading-[25.6px] mb-0">Inscrivez-vous pour recevoir</p>
                      <p className="leading-[25.6px] mb-0">les dernières actualités et</p>
                      <p className="leading-[25.6px]">opportunités.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0" data-node-id="261:408" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
                  <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-start overflow-clip px-[33px] py-[19px] relative rounded-[12px] shrink-0 w-[320px]" data-node-id="261:409" data-name="Input">
                    <div className="relative shrink-0 w-full" data-node-id="261:410" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
                        <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.4)] w-full" data-node-id="261:411">
                          <p className="leading-[normal]">votre@email.com</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bg-[#7c572e] content-stretch flex flex-col items-center justify-center px-[24px] py-[8px] right-[7.99px] rounded-[12px] top-[15px]" data-node-id="261:412" data-name="Button">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="261:413">
                      <p className="leading-[12px]">REJOINDRE</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute border-[rgba(255,255,255,0.05)] border-b border-solid gap-x-[64px] gap-y-[64px] grid grid-cols-[repeat(5,minmax(0,1fr))] grid-rows-[_220px] left-0 pb-[65px] px-[64px] right-0 top-[497px]" data-node-id="261:414" data-name="Navigation Columns">
        <div className="col-1 justify-self-stretch relative row-1 self-start shrink-0" data-node-id="261:415" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start pb-[8px] relative size-full">
            <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-node-id="261:416" data-name="Heading 5:margin">
              <div className="border-[rgba(124,87,46,0.2)] border-b border-solid content-stretch flex flex-col items-start pb-[9px] relative shrink-0 w-full" data-node-id="261:417" data-name="Heading 5">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#efbd8b] text-[18px] tracking-[1.8px] uppercase whitespace-nowrap" data-node-id="261:418">
                  <p className="leading-[27px]">INSTITUTION</p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="261:419" data-name="List">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:420" data-name="Item">
                <button className="[word-break:break-word] cursor-pointer flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="261:421">
                  <p className="leading-[24px]">Accueil</p>
                </button>
              </div>
              <a href={sitePath("./a-propos/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="261:422" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="261:423">
                  <p className="leading-[24px]">À propos</p>
                </div>
              </a>
              <a href={sitePath("./partenariat/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="261:424" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="261:425">
                  <p className="leading-[24px]">Partenariat</p>
                </div>
              </a>
              <a href={sitePath("./actualites/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="261:426" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="261:427">
                  <p className="leading-[24px]">Actualités</p>
                </div>
              </a>
              <a href={sitePath("./contact/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="261:428" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="261:429">
                  <p className="leading-[24px]">Contact</p>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className="col-2 justify-self-stretch relative row-1 self-start shrink-0" data-node-id="261:430" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start pb-[8px] relative size-full">
            <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-node-id="261:431" data-name="Heading 5:margin">
              <div className="border-[rgba(124,87,46,0.2)] border-b border-solid content-stretch flex flex-col items-start pb-[9px] relative shrink-0 w-full" data-node-id="261:432" data-name="Heading 5">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#efbd8b] text-[18px] tracking-[1.8px] uppercase whitespace-nowrap" data-node-id="261:433">
                  <p className="leading-[27px]">PÔLE TIC</p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="261:434" data-name="List">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:435" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="261:436">
                  <p className="leading-[24px]">APD - Digital</p>
                </div>
              </div>
              <a href={sitePath("./formations/dfe/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="261:437" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="261:438">
                  <p className="leading-[24px]">DFE - DevFront</p>
                </div>
              </a>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:439" data-name="Item">
                <a href={sitePath("./formations/dbe/")} className="[word-break:break-word] cursor-pointer flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="261:440">
                  <p className="leading-[24px]">DBE - DevBack</p>
                </a>
              </div>
              <a href={sitePath("./formations/abd/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="261:441" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="261:442">
                  <p className="leading-[24px]">ABD - Data Center</p>
                </div>
              </a>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:443" data-name="Item">
                <a href={sitePath("./formations/rsiot/")} className="[word-break:break-word] cursor-pointer flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="261:444">
                  <p className="leading-[24px]">RSIOT - Réseaux</p>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="col-3 justify-self-stretch relative row-1 self-start shrink-0" data-node-id="261:445" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start pb-[40px] relative size-full">
            <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-node-id="261:446" data-name="Heading 5:margin">
              <div className="border-[rgba(124,87,46,0.2)] border-b border-solid content-stretch flex flex-col items-start pb-[9px] relative shrink-0 w-full" data-node-id="261:447" data-name="Heading 5">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#efbd8b] text-[18px] tracking-[1.8px] uppercase whitespace-nowrap" data-node-id="261:448">
                  <p className="leading-[27px]">PÔLE AUTO</p>
                </div>
              </div>
            </div>
            <div className="content-stretch cursor-pointer flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="261:449" data-name="List">
              <a href={sitePath("./formations/ema/")} className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:450" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="261:451">
                  <p className="leading-[24px]">EMA - Maintenance</p>
                </div>
              </a>
              <a href={sitePath("./formations/eea/")} className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:452" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="261:453">
                  <p className="leading-[24px]">EEA - Électronique</p>
                </div>
              </a>
              <a href={sitePath("./formations/cpa/")} className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:454" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="261:455">
                  <p className="leading-[24px]">CPA - Carrosserie</p>
                </div>
              </a>
              <a href={sitePath("./formations/fca/")} className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:456" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="261:457">
                  <p className="leading-[24px]">FCA - Climatisation Auto</p>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className="col-4 justify-self-stretch relative row-1 self-start shrink-0" data-node-id="261:458" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start pb-[8px] relative size-full">
            <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-node-id="261:459" data-name="Heading 5:margin">
              <div className="border-[rgba(124,87,46,0.2)] border-b border-solid content-stretch flex flex-col items-start pb-[9px] relative shrink-0 w-full" data-node-id="261:460" data-name="Heading 5">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#efbd8b] text-[18px] tracking-[1.8px] uppercase whitespace-nowrap" data-node-id="261:461">
                  <p className="leading-[27px]">ADMISSIONS</p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="261:462" data-name="List">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:463" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="261:464">
                  <p className="leading-[24px]">Scolarité</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:467" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="261:468">
                  <p className="leading-[24px]">FAQ</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:469" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="261:470">
                  <p className="leading-[24px]">Bourses</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:471" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="261:472">
                  <p className="leading-[24px]">Vie Étudiante</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-5 justify-self-stretch relative row-1 self-start shrink-0" data-node-id="340:367" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start pb-[8px] relative size-full">
            <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-node-id="340:368" data-name="Heading 5:margin">
              <div className="border-[rgba(124,87,46,0.2)] border-b border-solid content-stretch flex flex-col items-start pb-[9px] relative shrink-0 w-full" data-node-id="340:369" data-name="Heading 5">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#efbd8b] text-[18px] tracking-[1.8px] uppercase whitespace-nowrap" data-node-id="340:370">
                  <p className="leading-[27px]">RESEAU ISEP - RISEP</p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="340:371" data-name="List">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="340:372" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="340:373">
                  <p className="leading-[24px] whitespace-pre-wrap">{`ISEP -  THIES`}</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="340:374" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="340:375">
                  <p className="leading-[24px] whitespace-pre-wrap">{`ISEP -  MBACKE`}</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="340:376" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="340:377">
                  <p className="leading-[24px] whitespace-pre-wrap">{`ISEP -  RICHARD-TOLL`}</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="340:378" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="340:379">
                  <p className="leading-[24px] whitespace-pre-wrap">{`ISEP -  BIGNONA`}</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="340:380" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="340:381">
                  <p className="leading-[24px] whitespace-pre-wrap">{`ISEP -  MATAM`}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[_65px] left-0 p-[64px] right-0 top-[782px]" data-node-id="261:484" data-name="Contact & Location Footer">
        <div className="col-1 content-stretch flex gap-[16px] h-[65px] items-start justify-self-stretch relative row-1 shrink-0" data-node-id="261:485" data-name="Container">
          <div className="bg-[rgba(124,87,46,0.1)] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[40px]" data-node-id="261:486" data-name="Overlay">
            <div className="relative shrink-0 size-[18px]" data-node-id="261:487" data-name="Container">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer1} />
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-node-id="261:489" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:490" data-name="Heading 6">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="261:491">
                <p className="leading-[21px]">Siège Social</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:492" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] whitespace-nowrap" data-node-id="261:493">
                <p className="leading-[20px] mb-0">Cité du Savoir, Diamniadio,</p>
                <p className="leading-[20px]">Dakar, Sénégal</p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-2 content-stretch flex gap-[16px] h-[65px] items-start justify-self-stretch relative row-1 shrink-0" data-node-id="261:494" data-name="Container">
          <div className="bg-[rgba(124,87,46,0.1)] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[40px]" data-node-id="261:495" data-name="Overlay">
            <div className="relative shrink-0 size-[18px]" data-node-id="261:496" data-name="Container">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer2} />
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="261:498" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:499" data-name="Heading 6">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="261:500">
                <p className="leading-[21px]">Téléphone</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0 w-full" data-node-id="261:501" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] whitespace-nowrap" data-node-id="261:502">
                <p className="leading-[20px]">+221 33 800 00 00</p>
              </div>
            </div>
            <div className="h-[20px] relative shrink-0 w-full" data-node-id="261:503" data-name="Container" />
          </div>
        </div>
        <div className="col-3 content-stretch flex gap-[16px] h-[65px] items-start justify-self-stretch relative row-1 shrink-0" data-node-id="261:505" data-name="Container">
          <div className="bg-[rgba(124,87,46,0.1)] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[40px]" data-node-id="261:506" data-name="Overlay">
            <div className="h-[16px] relative shrink-0 w-[20px]" data-node-id="261:507" data-name="Container">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer3} />
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="261:509" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:510" data-name="Heading 6">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="261:511">
                <p className="leading-[21px]">Email Support</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0 w-full" data-node-id="261:512" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] whitespace-nowrap" data-node-id="261:513">
                <p className="leading-[20px]">contact@isep-amadoutraore.sn</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:514" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] whitespace-nowrap" data-node-id="261:515">
                <p className="leading-[20px]">admission@isep-at.sn</p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-4 content-stretch flex gap-[16px] h-[65px] items-start justify-self-stretch relative row-1 shrink-0" data-node-id="261:516" data-name="Container">
          <div className="bg-[rgba(124,87,46,0.1)] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[40px]" data-node-id="261:517" data-name="Overlay">
            <div className="relative shrink-0 size-[20px]" data-node-id="261:518" data-name="Container">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer4} />
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="261:520" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:521" data-name="Heading 6">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="261:522">
                <p className="leading-[21px]">Horaires</p>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter'] font-normal items-start leading-[0] not-italic pt-[4px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] w-full whitespace-nowrap" data-node-id="261:523" data-name="Container">
              <div className="flex flex-col justify-center relative shrink-0" data-node-id="261:524">
                <p className="leading-[20px]">Accueil : 24h/7j</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0" data-node-id="344:1264">
                <p className="leading-[20px]">Administration : 24h/7j</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:525" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] whitespace-nowrap" data-node-id="261:526">
                <p className="leading-[20px]">
                  Cours : Lundi - Vendredi, 08h - 16h30
                  <br aria-hidden />
                  Samedi : 09h - 13h
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute border-[rgba(255,255,255,0.05)] border-solid border-t content-stretch flex flex-col items-start left-0 pb-[32px] pt-[33px] right-0 top-[1039px]" data-node-id="261:527" data-name="Cinematic Bottom Bar">
        <div className="max-w-[1280px] relative shrink-0 w-full" data-node-id="261:528" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between max-w-[inherit] px-[64px] relative size-full">
            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="261:529" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.4)] tracking-[0.6px] whitespace-nowrap" data-node-id="261:530">
                <p className="leading-[16px]">© 2026 ISEP AMADOU TRAORÉ. TOUS DROITS RESERVES.</p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-node-id="261:531" data-name="Margin">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-[rgba(255,255,255,0.2)] uppercase whitespace-nowrap" data-node-id="261:532">
                  <p className="leading-[15px]">{`Excellence & innovation. Designed And powered by code-X `}</p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[32px] items-start relative shrink-0" data-node-id="261:533" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-node-id="261:534" data-name="Link">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.4)] tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="261:535">
                  <p className="leading-[16px]">MENTIONS LÉGAL</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-node-id="261:536" data-name="Link">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.4)] tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="261:537">
                  <p className="leading-[16px]">PLAN DU SITE</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-node-id="261:538" data-name="Link">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.4)] tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="261:539">
                  <p className="leading-[16px]">POLITIQUE DE CONFIDENTIALITÉ</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-gradient-to-r from-[rgba(124,87,46,0)] h-px left-[33.33%] right-[33.33%] shadow-[0px_0px_15px_0px_rgba(200,154,107,0.5)] to-[rgba(124,87,46,0)] top-0 via-1/2 via-[rgba(124,87,46,0.5)]" data-node-id="261:540" data-name="Subtle luminous separator" />
      </div>
    </div>
  );
}

export default function IsepDiamniadioApd() {
  return (
    <div className="bg-white relative size-full" data-node-id="529:9863" data-name="ISEP Diamniadio - APD">
      <div className="absolute h-[5793px] left-0 right-0 top-[67px]" data-node-id="529:9864" data-name="Main">
        <div className="absolute content-stretch flex h-[770px] items-center justify-center left-0 overflow-clip right-0 top-[10.41px]" data-node-id="529:9865" data-name="Hero Section">
          <div className="absolute bg-[#4b2a1a] content-stretch flex flex-col inset-0 items-start justify-center" data-node-id="529:9866" data-name="Background">
            <div className="aspect-[1328/789] relative shrink-0 w-full" data-node-id="529:9867" data-name="image 16">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage16} />
            </div>
          </div>
          <div className="absolute bg-gradient-to-r from-[#4b2a1a] inset-0 to-[rgba(75,42,26,0)] via-1/2 via-[rgba(75,42,26,0.8)]" data-node-id="529:9868" data-name="Gradient" />
        </div>
        <div className="absolute bg-[#f9f9f9] content-stretch flex flex-col items-start left-0 p-[64px] right-0 top-[3216px]" data-node-id="529:9869" data-name="Section - Projets & Débouchés">
          <div className="gap-x-[64px] gap-y-[64px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_567.97px] relative shrink-0 w-full" data-node-id="529:9870" data-name="Container">
            <div className="col-1 content-stretch flex flex-col gap-[32px] items-start relative row-1 self-start shrink-0 w-[544px]" data-node-id="529:9871" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9872" data-name="Heading 2">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[48px] w-full" data-node-id="529:9873">
                  <p className="leading-[57.6px] mb-0">Débouchés de</p>
                  <p className="leading-[57.6px]">Carrière</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="529:9874" data-name="Container">
                <div className="bg-white border-[#c89a6b] border-l-4 border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col items-start pl-[28px] pr-[24px] py-[24px] relative rounded-br-[8px] rounded-tr-[8px] shrink-0 w-full" data-node-id="529:9875" data-name="Background+VerticalBorder+Shadow">
                  <div className="relative shrink-0 w-full" data-node-id="529:9876" data-name="Heading 4">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="529:9877">
                        <p className="leading-[33.6px]">Développeur Back-End</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full" data-node-id="529:9878" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="529:9879">
                        <p className="leading-[24px] mb-0">Concevoir les structures logicielles au cœur des applications</p>
                        <p className="leading-[24px]">métiers.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white border-[#321607] border-l-4 border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[0.01px] items-start pl-[28px] pr-[24px] py-[24px] relative rounded-br-[8px] rounded-tr-[8px] shrink-0 w-full" data-node-id="529:9880" data-name="Background+VerticalBorder+Shadow">
                  <div className="relative shrink-0 w-full" data-node-id="529:9881" data-name="Heading 4">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="529:9882">
                        <p className="leading-[33.6px]">Ingénieur Cloud</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full" data-node-id="529:9883" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="529:9884">
                        <p className="leading-[24px] mb-0">Gérer et optimiser les infrastructures dématérialisées à grande</p>
                        <p className="leading-[24px]">échelle.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white border-[#83746e] border-l-4 border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col items-start pl-[28px] pr-[24px] py-[24px] relative rounded-br-[8px] rounded-tr-[8px] shrink-0 w-full" data-node-id="529:9885" data-name="Background+VerticalBorder+Shadow">
                  <div className="relative shrink-0 w-full" data-node-id="529:9886" data-name="Heading 4">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="529:9887">
                        <p className="leading-[33.6px]">Architecte API</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full" data-node-id="529:9888" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="529:9889">
                        <p className="leading-[24px] mb-0">Standardiser les échanges de données entre services</p>
                        <p className="leading-[24px]">hétérogènes.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0)] col-2 content-stretch flex flex-col items-start justify-center justify-self-start overflow-clip relative rounded-[16px] row-1 self-start shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] shrink-0 w-[615px]" data-node-id="529:9890" data-name="Overlay+Shadow">
              <div className="h-[717px] relative shrink-0 w-[615px]" data-node-id="529:9891" data-name="image 19">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[128.82%] left-[-0.02%] max-w-none top-[-0.13%] w-[100.04%]" src={imgImage19} />
                </div>
              </div>
              <div className="absolute bg-gradient-to-t content-stretch flex from-[rgba(50,22,7,0.9)] inset-[0_0_0.03px_0] items-end p-[32px] to-[rgba(50,22,7,0)]" data-node-id="529:9892" data-name="Background">
                <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="529:9893" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9894" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal italic justify-center leading-[0] relative shrink-0 text-[18px] text-white whitespace-nowrap" data-node-id="529:9895">
                      <p className="leading-[28px] mb-0">{`"L'ISEP m'a donné les clés pour intégrer une Fintech`}</p>
                      <p className="leading-[28px] mb-0">{`dès ma sortie d'études grâce à la formation orientée`}</p>
                      <p className="leading-[28px]">{`micro-services."`}</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9896" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#c89a6b] text-[14px] tracking-[1.4px] uppercase whitespace-nowrap" data-node-id="529:9897">
                      <p className="leading-[20px]">Massouda dieng — APD 2023</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-[#f9f9f9] content-stretch flex flex-col items-start left-0 p-[64px] right-0 top-[4002.41px]" data-node-id="529:9898" data-name="Section - FAQ & Contact Form">
          <div className="gap-x-[64px] gap-y-[64px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_426px] relative shrink-0 w-full" data-node-id="529:9899" data-name="Container">
            <div className="col-1 content-stretch flex flex-col gap-[32.01px] items-start justify-self-stretch pb-[181.4px] relative row-1 self-start shrink-0" data-node-id="529:9900" data-name="Container">
              <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="529:9901" data-name="Heading 2">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[48px] w-full" data-node-id="529:9902">
                  <p className="leading-[57.6px]">Questions fréquentes</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="529:9903" data-name="Container">
                <div className="border-[rgba(50,22,7,0.1)] border-b border-solid content-stretch flex flex-col items-start pb-[17px] relative shrink-0 w-full" data-node-id="529:9904" data-name="Details">
                  <div className="relative shrink-0 w-full" data-node-id="529:9905" data-name="Slot → Summary">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] whitespace-nowrap" data-node-id="529:9906">
                        <p className="leading-[24px]">{`Quels sont les prérequis pour intégrer l'APD ?`}</p>
                      </div>
                      <div className="h-[7.4px] relative shrink-0 w-[12px]" data-node-id="529:9907" data-name="Container">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer5} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="border-[rgba(50,22,7,0.1)] border-b border-solid content-stretch flex flex-col items-start pb-[17px] relative shrink-0 w-full" data-node-id="529:9909" data-name="Details">
                  <div className="relative shrink-0 w-full" data-node-id="529:9910" data-name="Slot → Summary">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] whitespace-nowrap" data-node-id="529:9911">
                        <p className="leading-[24px]">La formation est-elle disponible en alternance ?</p>
                      </div>
                      <div className="h-[7.4px] relative shrink-0 w-[12px]" data-node-id="529:9912" data-name="Container">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer5} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="border-[rgba(50,22,7,0.1)] border-b border-solid content-stretch flex flex-col items-start pb-[17px] relative shrink-0 w-full" data-node-id="529:9914" data-name="Details">
                  <div className="relative shrink-0 w-full" data-node-id="529:9915" data-name="Slot → Summary">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] whitespace-nowrap" data-node-id="529:9916">
                        <p className="leading-[24px]">Quels diplômes sont délivrés ?</p>
                      </div>
                      <div className="h-[7.4px] relative shrink-0 w-[12px]" data-node-id="529:9917" data-name="Container">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer5} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-2 h-[327px] justify-self-start relative row-1 self-start shrink-0 w-[491px]" data-node-id="529:9919" data-name="image 21">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage21} />
            </div>
          </div>
        </div>
        <MainFooterBody className="absolute bg-[#321607] h-[1155px] left-0 overflow-clip right-0 top-[4638px]" />
      </div>
      <div className="-translate-x-1/2 absolute gap-x-[115px] gap-y-[59px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_471.17px] left-[calc(50%+1.5px)] top-[950px] w-[1315px]" data-node-id="529:9921" data-name="Presentation Section">
        <div className="col-1 content-stretch flex flex-col gap-[31.1px] items-start px-[24px] relative row-1 self-center shrink-0 w-[544px]" data-node-id="529:9922" data-name="Container">
          <div className="content-stretch flex flex-col items-start pb-[0.9px] relative shrink-0 w-full" data-node-id="529:9923" data-name="Heading 2">
            <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[36px] w-full" data-node-id="529:9924">
              <p className="leading-[57.6px]">Pilotage de la Performance Digitale</p>
            </div>
          </div>
          <div className="bg-[#c89a6b] h-[4px] relative shrink-0 w-[130px]" data-node-id="529:9925" data-name="Background" />
          <div className="content-stretch flex flex-col items-start pb-[0.885px] relative shrink-0 w-full" data-node-id="529:9926" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-normal justify-center leading-[0] relative shrink-0 text-[#51443f] text-[18px] w-full" data-node-id="529:9927">
              <p className="leading-[28.8px]">{`L'ISEP Amadou Traoré forme des experts capables de décrypter et d'optimiser l'impact réel des plateformes numériques. À travers le programme APD, nos étudiants apprennent à transformer les données brutes en stratégies d'amélioration continue. Notre cursus allie l'étude poussée des métriques aux outils d'audit les plus innovants du marché.`}</p>
            </div>
          </div>
          <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_112px] pt-[0.9px] relative shrink-0 w-full" data-node-id="529:9928" data-name="Container">
            <div className="bg-white border border-[#d5c3bc] border-solid col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch p-[25px] relative rounded-[8px] row-1 self-start shrink-0" data-node-id="529:9929" data-name="Background+Border">
              <div className="relative shrink-0 w-full" data-node-id="529:9930" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Manrope'] font-semibold justify-center leading-[0] relative shrink-0 text-[#c89a6b] text-[36px] w-full" data-node-id="529:9931">
                    <p className="leading-[40px]">95%</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="529:9932" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] uppercase w-full" data-node-id="529:9933">
                    <p className="leading-[14px]">{`TAUX D'INSERTION`}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white border border-[#d5c3bc] border-solid col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch p-[25px] relative rounded-[8px] row-1 self-start shrink-0" data-node-id="529:9934" data-name="Background+Border">
              <div className="relative shrink-0 w-full" data-node-id="529:9935" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Manrope'] font-semibold justify-center leading-[0] relative shrink-0 text-[#c89a6b] text-[36px] w-full" data-node-id="529:9936">
                    <p className="leading-[40px]">12+</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="529:9937" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] uppercase w-full" data-node-id="529:9938">
                    <p className="leading-[14px]">PROJETS RÉELS</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-2 content-stretch flex flex-col h-[306px] items-start relative row-1 self-center shrink-0 w-[544px]" data-node-id="529:9939" data-name="Container">
          <div className="absolute inset-[-48.59px_-51px_-49.41px_-17px] rounded-[16px]" data-node-id="529:9940" data-name="Overlay+Blur">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgOverlayBlur} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[28px] items-start left-[80px] max-w-[1280px] right-[80px] top-[1514px]" data-node-id="529:9941" data-name="Container">
        <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="529:9942" data-name="Heading 2">
          <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[36px] whitespace-nowrap" data-node-id="529:9943">
            <p className="leading-[57.6px]">Compétences Développées</p>
          </div>
        </div>
        <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(12,minmax(0,1fr))] grid-rows-[__300px_155.59px] relative shrink-0 w-full" data-node-id="529:9944" data-name="Container">
          <div className="bg-white border-2 border-[rgba(213,195,188,0.5)] border-solid col-[1/span_8] content-stretch flex flex-col items-start justify-between justify-self-stretch p-[34px] relative rounded-[8px] row-1 self-stretch shrink-0" data-node-id="529:9945" data-name="Background+Border">
            <div className="relative shrink-0 w-full" data-node-id="529:9946" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8.01px] items-start relative size-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9947" data-name="Heading 4">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#7c572e] text-[24px] w-full" data-node-id="529:9948">
                    <p className="leading-[33.6px]">{`Data Analytics & Business Intelligence`}</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start max-w-[448px] relative shrink-0 w-[448px]" data-node-id="529:9949" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] whitespace-nowrap" data-node-id="529:9950">
                    <p className="leading-[24px] mb-0">Exploitation avancée de SQL, modélisation de données</p>
                    <p className="leading-[24px] mb-0">{`dimensionnelle et création d'architectures décisionnelles`}</p>
                    <p className="leading-[24px]">performantes.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="529:9951" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-start relative size-full">
                <div className="bg-[#eee] content-stretch flex flex-col items-start px-[12px] py-[4px] relative rounded-[22px] self-stretch shrink-0" data-node-id="529:9952" data-name="Background">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[12px] whitespace-nowrap" data-node-id="529:9953">
                    <p className="leading-[12px]">PL/SQL</p>
                  </div>
                </div>
                <div className="bg-[#eee] content-stretch flex flex-col items-start px-[12px] py-[4px] relative rounded-[17px] self-stretch shrink-0" data-node-id="529:9954" data-name="Background">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[12px] whitespace-nowrap" data-node-id="529:9955">
                    <p className="leading-[12px]">T-SQL</p>
                  </div>
                </div>
                <div className="bg-[#eee] content-stretch flex flex-col items-start px-[12px] py-[4px] relative rounded-[19px] self-stretch shrink-0" data-node-id="529:9956" data-name="Background">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[12px] whitespace-nowrap" data-node-id="529:9957">
                    <p className="leading-[12px]">Optimisation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--color-3,#c89a6b)] col-[9/span_4] drop-shadow-[0px_0px_10px_rgba(200,154,107,0.15)] h-[300px] relative rounded-[8px] row-1 self-start shrink-0 w-[410.667px]" data-node-id="529:9958" data-name="Background+Shadow">
            <div className="-translate-x-1/2 absolute left-[calc(50%+0.33px)] size-[70px] top-[47.41px]" data-node-id="537:6842" data-name="Total Sales">
              <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgTotalSales} />
            </div>
            <div className="absolute content-stretch flex flex-col items-start left-[32px] pb-[8px] right-[32px] top-[126.01px]" data-node-id="529:9962" data-name="Heading 4:margin">
              <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="529:9963" data-name="Heading 4">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[24px] text-center text-white whitespace-nowrap" data-node-id="529:9964">
                  <p className="leading-[33.6px]">{`Reporting & Viz`}</p>
                </div>
              </div>
            </div>
            <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center left-[32px] right-[32px] top-[calc(50%+66.01px)]" data-node-id="529:9965" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white w-full" data-node-id="529:9966">
                <p className="leading-[24px] mb-0">Conception de dashboards interactifs</p>
                <p className="leading-[24px] mb-0">sous Power BI et Tableau pour un</p>
                <p className="leading-[24px] mb-0">pilotage en temps réel des indicateurs</p>
                <p className="leading-[24px]">clés.</p>
              </div>
            </div>
          </div>
          <div className="bg-white border-2 border-[rgba(213,195,188,0.5)] border-solid col-[1/span_4] content-stretch flex flex-col gap-[8.01px] items-start justify-self-stretch p-[34px] relative rounded-[8px] row-2 self-start shrink-0" data-node-id="529:9967" data-name="Background+Border">
            <div className="relative shrink-0 w-full" data-node-id="529:9968" data-name="Heading 4">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#7c572e] text-[24px] w-full" data-node-id="529:9969">
                  <p className="leading-[33.6px]">Automation</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="529:9970" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#79542b] text-[16px] w-full" data-node-id="529:9971">
                  <p className="leading-[24px] mb-0">{`Scripting Python pour l'automatisation`}</p>
                  <p className="leading-[24px] mb-0">de la collecte et du traitement des</p>
                  <p className="leading-[24px]">données hétérogènes.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border-2 border-[rgba(213,195,188,0.5)] border-solid col-[5/span_8] content-stretch flex h-[155.59px] items-center justify-between justify-self-stretch overflow-clip p-[34px] relative rounded-[8px] row-2 shrink-0" data-node-id="529:9972" data-name="Background+Border">
            <div className="relative shrink-0" data-node-id="529:9973" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8.01px] items-start pr-[16px] relative size-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9974" data-name="Heading 4">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#7c572e] text-[24px] whitespace-nowrap" data-node-id="529:9975">
                    <p className="leading-[33.6px] whitespace-pre">{`Pilotage de la Performance  `}</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9976" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] whitespace-nowrap" data-node-id="529:9977">
                    <p className="leading-[24px] mb-0">Analyse des flux digitaux, optimisation du ROI et définition de KPIs</p>
                    <p className="leading-[24px]">stratégiques.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#c89a6b] h-full relative rounded-[4px] shrink-0 w-[95px]" data-node-id="529:9978" data-name="Overlay">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center relative size-full">
                <div className="content-stretch flex flex-[1_0_0] items-end min-h-px p-[16px] relative w-[131px]" data-node-id="529:9979" data-name="Placeholder for visual data graph element">
                  <div className="bg-[#7c572e] h-[17.27px] relative rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[8px]" data-node-id="529:9980" data-name="Background" />
                  <div className="content-stretch flex flex-col h-[34.55px] items-start justify-center pl-[4px] relative shrink-0 w-[12px]" data-node-id="529:9981" data-name="Margin">
                    <div className="bg-[#7c572e] flex-[1_0_0] min-h-px relative rounded-tl-[2px] rounded-tr-[2px] w-[8px]" data-node-id="529:9982" data-name="Background" />
                  </div>
                  <div className="content-stretch flex flex-col h-[25.91px] items-start justify-center pl-[4px] relative shrink-0 w-[12px]" data-node-id="529:9983" data-name="Margin">
                    <div className="bg-[#7c572e] flex-[1_0_0] min-h-px relative rounded-tl-[2px] rounded-tr-[2px] w-[8px]" data-node-id="529:9984" data-name="Background" />
                  </div>
                  <div className="content-stretch flex flex-col h-[46.06px] items-start justify-center pl-[4px] relative shrink-0 w-[12px]" data-node-id="529:9985" data-name="Margin">
                    <div className="bg-[#7c572e] flex-[1_0_0] min-h-px relative rounded-tl-[2px] rounded-tr-[2px] w-[8px]" data-node-id="529:9986" data-name="Background" />
                  </div>
                  <div className="content-stretch flex flex-col h-[31.67px] items-start justify-center pl-[4px] relative shrink-0 w-[12px]" data-node-id="529:9987" data-name="Margin">
                    <div className="bg-[#7c572e] flex-[1_0_0] min-h-px relative rounded-tl-[2px] rounded-tr-[2px] w-[8px]" data-node-id="529:9988" data-name="Background" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[64px] max-w-[672px] right-[calc(40%+128px)] top-[293px]" data-node-id="529:9990" data-name="Container">
        <div className="bg-[rgba(124,87,46,0.2)] border border-[rgba(124,87,46,0.3)] border-solid content-stretch flex items-start px-[13px] py-[5px] relative rounded-[12px] shrink-0" data-node-id="529:9991" data-name="Overlay+Border">
          <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#ffdcbc] text-[12px] tracking-[1.2px] uppercase w-[199.56px]" data-node-id="529:9992">
            <p className="leading-[12px]">EXPERTISE TECHNOLOGIQUE</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9993" data-name="Heading 1">
          <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-bold justify-center leading-[0] relative shrink-0 text-[64px] text-shadow-[0px_2px_4px_rgba(0,0,0,0.3)] text-white tracking-[-1.28px] w-[770px]" data-node-id="529:9994">
            <p className="leading-[80px] mb-0">Analyse de</p>
            <p className="leading-[80px] text-[#efbd8b]">Performance Digitale</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[735px]" data-node-id="529:9995" data-name="Container">
          <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white w-full" data-node-id="529:9996">
            <p className="leading-[29.25px] mb-0">{`Une formation d'excellence orientée Data Analytics, Business Intelligence et pilotage`}</p>
            <p className="leading-[29.25px]">stratégique de la performance numérique. Formez-vous aux métiers de demain.</p>
          </div>
        </div>
        <div className="content-stretch flex gap-[16px] items-start pt-[48px] relative shrink-0 w-full" data-node-id="529:9997" data-name="Container">
          <div className="bg-[var(--color-3,#c89a6b)] content-stretch drop-shadow-[0px_0px_10px_rgba(200,154,107,0.15)] flex flex-col items-start px-[32px] py-[16px] relative rounded-[39px] self-stretch shrink-0" data-node-id="529:9998" data-name="Link">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#301406] text-[14px] tracking-[0.7px] whitespace-nowrap" data-node-id="529:9999">
              <p className="leading-[14px]">Découvrir le programme</p>
            </div>
          </div>
          <div className="backdrop-blur-[2px] border border-[rgba(255,255,255,0.3)] border-solid content-stretch flex flex-col items-start px-[33px] py-[17px] relative rounded-[40px] self-stretch shrink-0" data-node-id="529:10000" data-name="Link">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white tracking-[0.7px] whitespace-nowrap" data-node-id="529:10001">
              <p className="leading-[14px]">Postuler maintenant</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-white content-stretch flex flex-col items-start left-0 pb-[64px] pt-[32px] right-0 top-[2173px]" data-node-id="529:10002" data-name="Section - Curriculum Timeline">
        <div className="content-stretch flex flex-col gap-[45px] items-start pl-[69px] pr-[64px] relative shrink-0 w-full" data-node-id="529:10003" data-name="Container">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:10004" data-name="Heading 2">
            <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[36px] whitespace-nowrap" data-node-id="529:10005">
              <p className="leading-[41.6px]">Parcours Académique</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[81px] items-start relative shrink-0 w-full" data-node-id="529:10006" data-name="Container">
            <div className="-translate-x-1/2 absolute bg-[rgba(75,42,26,0.5)] bottom-[0.01px] left-[calc(50%+1px)] top-[-0.01px] w-px" data-node-id="529:10007" data-name="Vertical Divider" />
            <div className="h-[66px] relative shrink-0 w-full" data-node-id="529:10008" data-name="Semester 1">
              <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-0 pr-[24px] right-[51.74%] top-[calc(50%-0.01px)]" data-node-id="529:10009" data-name="Container">
                <div className="content-stretch flex flex-col items-end mb-[-0.99px] relative shrink-0 w-full" data-node-id="529:10010" data-name="Heading 4">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] text-right whitespace-nowrap" data-node-id="529:10011">
                    <p className="leading-[33.6px]">Semestre 1</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-end pb-[0.59px] relative shrink-0 w-full" data-node-id="529:10012" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[16px] text-right whitespace-nowrap" data-node-id="529:10013">
                    <p className="leading-[24px]">{`IMMERSION & FONDATIONS`}</p>
                  </div>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[51.74%] pl-[24px] right-0 top-1/2" data-node-id="529:10014" data-name="Container">
                <div className="bg-white border border-[rgba(50,22,7,0.23)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-start p-[17px] relative rounded-[8px] shrink-0 w-full" data-node-id="529:10015" data-name="List">
                  <div className="relative shrink-0 w-full" data-node-id="529:10016" data-name="Item">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="529:10017">
                        <p className="leading-[14px]">• Architecture des ordinateurs</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full" data-node-id="529:10018" data-name="Item">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="529:10019">
                        <p className="leading-[14px]">{`• Protocoles TCP/IP & Routage`}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-[#ba8e60] content-stretch flex items-center justify-center left-[636px] rounded-[12px] size-[40px] top-[calc(50%-4px)]" data-node-id="529:10020" data-name="Background">
                <div className="[word-break:break-word] flex flex-col font-['Nimbus_Sans'] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:10021">
                  <p className="leading-[24px]">1</p>
                </div>
              </div>
            </div>
            <div className="h-[66px] relative shrink-0 w-full" data-node-id="529:10022" data-name="Semester 2">
              <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-0 pr-[24px] right-[51.74%] top-1/2" data-node-id="529:10023" data-name="Container">
                <div className="bg-white border border-[rgba(50,22,7,0.23)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-start p-[17px] relative rounded-[7px] shrink-0 w-full" data-node-id="529:10024" data-name="List">
                  <div className="relative shrink-0 w-full" data-node-id="529:10025" data-name="Item">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="529:10026">
                        <p className="leading-[14px]">• Linux Advanced Admin</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full" data-node-id="529:10027" data-name="Item">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="529:10028">
                        <p className="leading-[14px]">{`• VMware & Hyper-V Essentials`}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[51.74%] pl-[24px] right-0 top-[calc(50%-0.01px)]" data-node-id="529:10029" data-name="Container">
                <div className="content-stretch flex flex-col items-start mb-[-0.99px] relative shrink-0 w-full" data-node-id="529:10030" data-name="Heading 4">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="529:10031">
                    <p className="leading-[33.6px]">Semestre 2</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="529:10032" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="529:10033">
                    <p className="leading-[25.6px]">{`Administration Linux & Virtualisation.`}</p>
                  </div>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-[var(--color-2,#7c572e)] content-stretch flex items-center justify-center left-[636px] rounded-[12px] size-[40px] top-[calc(50%+2px)]" data-node-id="529:10034" data-name="Background">
                <div className="[word-break:break-word] flex flex-col font-['Nimbus_Sans'] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:10035">
                  <p className="leading-[24px]">2</p>
                </div>
              </div>
            </div>
            <div className="h-[66px] relative shrink-0 w-full" data-node-id="529:10036" data-name="Semester 3">
              <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-0 pr-[24px] right-[51.74%] top-[calc(50%-0.01px)]" data-node-id="529:10037" data-name="Container">
                <div className="content-stretch flex flex-col items-end mb-[-0.99px] relative shrink-0 w-full" data-node-id="529:10038" data-name="Heading 4">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] text-right whitespace-nowrap" data-node-id="529:10039">
                    <p className="leading-[33.6px]">Semestre 3</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-end pb-[0.59px] relative shrink-0 w-full" data-node-id="529:10040" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] text-right whitespace-nowrap" data-node-id="529:10041">
                    <p className="leading-[25.6px]">{`Cloud, Kubernetes & Cybersécurité.`}</p>
                  </div>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[51.74%] pl-[24px] right-0 top-1/2" data-node-id="529:10042" data-name="Container">
                <div className="bg-white border border-[rgba(50,22,7,0.23)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-start p-[17px] relative rounded-[8px] shrink-0 w-full" data-node-id="529:10043" data-name="List">
                  <div className="relative shrink-0 w-full" data-node-id="529:10044" data-name="Item">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="529:10045">
                        <p className="leading-[14px]">• Cloud Architect (AWS/Azure)</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full" data-node-id="529:10046" data-name="Item">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="529:10047">
                        <p className="leading-[14px]">{`• Ethical Hacking & Pentest`}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-[var(--maron-leger,#4b2a1a)] content-stretch flex items-center justify-center left-[634px] rounded-[12px] size-[40px] top-[calc(50%+8px)]" data-node-id="529:10048" data-name="Background">
                <div className="[word-break:break-word] flex flex-col font-['Nimbus_Sans'] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:10049">
                  <p className="leading-[24px]">3</p>
                </div>
              </div>
            </div>
            <div className="h-[66px] relative shrink-0 w-full" data-node-id="529:10050" data-name="Semester 4">
              <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-0 pr-[24px] right-[51.74%] top-1/2" data-node-id="529:10051" data-name="Container">
                <div className="bg-white border border-[rgba(50,22,7,0.23)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-start p-[17px] relative rounded-[8px] shrink-0 w-full" data-node-id="529:10052" data-name="List">
                  <div className="relative shrink-0 w-full" data-node-id="529:10053" data-name="Item">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="529:10054">
                        <p className="leading-[14px]">{`• Projet de Fin d'Études`}</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full" data-node-id="529:10055" data-name="Item">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="529:10056">
                        <p className="leading-[14px]">• Stage Professionnel (6 mois)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[51.74%] pl-[24px] right-0 top-[calc(50%-0.01px)]" data-node-id="529:10057" data-name="Container">
                <div className="content-stretch flex flex-col items-start mb-[-0.99px] relative shrink-0 w-full" data-node-id="529:10058" data-name="Heading 4">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="529:10059">
                    <p className="leading-[33.6px]">Semestre 4</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="529:10060" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="529:10061">
                    <p className="leading-[25.6px]">{`Projet Professionnel & Stage.`}</p>
                  </div>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-[#321607] content-stretch flex items-center justify-center left-[634px] rounded-[12px] size-[40px] top-[calc(50%+2px)]" data-node-id="529:10062" data-name="Background">
                <div className="[word-break:break-word] flex flex-col font-['Nimbus_Sans'] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:10063">
                  <p className="leading-[24px]">4</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <TechnologiesSection className="absolute bg-[#4b2a1a] content-stretch flex flex-col items-start left-0 overflow-clip pb-[64px] pt-[63px] px-[64px] right-0 top-[2900px]" />
      <TopNavBar className="absolute backdrop-blur-[6px] bg-white border-[rgba(213,195,188,0.3)] border-b border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col items-start left-0 pb-px top-0 w-[1440px]" />
    </div>
  );
}
