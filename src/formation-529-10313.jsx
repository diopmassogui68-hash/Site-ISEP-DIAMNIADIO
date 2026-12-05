import {sitePath} from './routes.js';
const imgRectangle1 = "./assets/64122e0f-daaf-4cb4-832b-431860203f44.png";
const imgContainer = "./assets/fc9501fe-a873-4cd2-8f2a-927bfb6956d5.svg";
const imgTikTok = "./assets/da363ae5-8c5b-413f-b8eb-8d97cf2b07d3.png";
const imgYouTube = "./assets/5fd01cfa-93ca-4033-871e-0c544c282fb8.png";
const imgFacebook = "./assets/8cdb71b0-28c2-4339-b4e3-b8487b49f54d.png";
const imgLinkedIn = "./assets/c3df9dbd-c535-4c82-b3fa-b3f026dfd349.png";
const imgContainer1 = "./assets/9cd26926-ca92-4417-b939-7032b1f7e8d5.svg";
const imgContainer2 = "./assets/5af5ad0d-2796-4ddb-b547-a8ca589e46eb.svg";
const imgContainer3 = "./assets/239819f3-d119-43f3-9ebb-ee053f5cd551.svg";
const imgContainer4 = "./assets/deaa4f0a-64c4-4295-a8a1-6db99335f669.svg";
const imgIcon = "./assets/e1f5dfee-80ba-4c6e-9d3e-247380890854.svg";
const imgIcon1 = "./assets/2a7c4e69-87f0-4209-b358-7beeeec12024.svg";
const imgIcon2 = "./assets/d3075738-ddd7-43d5-9b30-6bda81f8c928.svg";
const imgIcon3 = "./assets/f26c9210-59db-4721-bf58-035659bd3ec1.svg";
const imgImage16 = "./assets/e9ab9962-58b8-45d1-8612-0522325dc107.png";
const imgAtelierPeinture = "./assets/9ef6b96f-4878-4608-8ee5-bc15d5fa918e.png";
const imgImage22 = "./assets/8d1bab1d-6f0b-4ece-bfc4-9e1a089c6245.png";
const imgImage21 = "./assets/d318fe35-2e20-4534-8999-928e569e7a8a.png";
const imgContainer5 = "./assets/1a66ff2a-2004-497c-aec3-64e4ad0981ac.svg";
const imgContainer6 = "./assets/94cdee62-17b5-4e41-ac48-fdf515bd8332.svg";
const imgContainer7 = "./assets/eeeae379-6f2e-4a63-b296-97accd90d61f.svg";
const imgContainer8 = "./assets/409d66bd-180d-4c1c-bcbb-6ef6818bdf9e.svg";
const imgContainer9 = "./assets/813aa936-ef56-4614-b733-bd93d3e4e18d.svg";
const imgContainer10 = "./assets/4046940d-a942-4840-8f38-b7bd6b6efeee.svg";
const imgContainer11 = "./assets/15e70beb-924d-47dc-83ec-1f39490c71a3.svg";
const imgContainer12 = "./assets/4e511dcc-cb2b-4049-8160-dbca943ce04e.svg";
const imgContainer13 = "./assets/6df5ff0a-c2d8-496a-b66d-e41eb0d4478b.svg";
const imgContainer14 = "./assets/27f1ac80-0339-42d7-8c35-64379291f0d3.svg";
const imgContainer15 = "./assets/f42d1bd2-8fb8-49b6-b5e0-fb2525cdb6b6.svg";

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
                <p className="leading-[16.8px]"><a href={sitePath("./")}>Accueil</a></p>
              </div>
            </div>
            <div className="border-[#7c572e] border-b-2 border-solid content-stretch flex flex-col items-start pb-[6px] relative shrink-0" data-node-id="495:3432" data-name="Link">
              <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-bold justify-center leading-[0] relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-[84px]" data-node-id="495:3433">
                <p className="leading-[16.8px]"><a href={sitePath("./formations/")}>Formations</a></p>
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
                  <p className="leading-[24px]"><a href={sitePath("./")}>Accueil</a></p>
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
              <a href={sitePath("./formations/apd/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="261:435" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="261:436">
                  <p className="leading-[24px]">APD - Digital</p>
                </div>
              </a>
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
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="261:449" data-name="List">
              <a href={sitePath("./formations/ema/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="261:450" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="261:451">
                  <p className="leading-[24px]">EMA - Maintenance</p>
                </div>
              </a>
              <a href={sitePath("./formations/eea/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="261:452" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="261:453">
                  <p className="leading-[24px]">EEA - Électronique</p>
                </div>
              </a>
              <a href={sitePath("./formations/cpa/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="261:454" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="261:455">
                  <p className="leading-[24px]">CPA - Carrosserie</p>
                </div>
              </a>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:456" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="261:457">
                  <p className="leading-[24px]">FCA - Climatisation Auto</p>
                </div>
              </div>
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

function PresentationSection({ className }) {
  return (
    <div className={className || "bg-[#f9f9f9] content-stretch flex flex-col h-[595px] items-start pb-[64px] pt-[63px] px-[64px] relative w-[1440px]"} data-node-id="480:3444" data-name="Presentation Section">
      <div className="content-stretch flex flex-col gap-[64px] items-start max-w-[1280px] relative shrink-0 w-full" data-node-id="266:334" data-name="Container">
        <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[672px] relative shrink-0 w-[672px]" data-node-id="266:335" data-name="Container">
          <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="266:336" data-name="Heading 2">
            <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[48px] w-full" data-node-id="266:337">
              <p className="leading-[57.6px]">Excellence Pédagogique</p>
            </div>
          </div>
          <div className="bg-[#7c572e] h-[4px] relative shrink-0 w-[80px]" data-node-id="266:338" data-name="Background" />
          <div className="content-stretch flex flex-col items-start pb-[0.69px] pt-[14.9px] relative shrink-0 w-full" data-node-id="266:339" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[18px] w-full" data-node-id="266:340">
              <p className="leading-[28.8px] mb-0">Notre programme allie théorie rigoureuse et pratique intensive pour former les</p>
              <p className="leading-[28.8px]">futurs leaders de la maintenance esthétique automobile.</p>
            </div>
          </div>
        </div>
        <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[_299.56px] relative shrink-0 w-full" data-node-id="266:341" data-name="Container">
          <div className="bg-white border border-[rgba(213,195,188,0.1)] border-solid col-1 content-stretch flex flex-col gap-[7.1px] items-start justify-self-stretch pb-[58.59px] pt-[33px] px-[33px] relative row-1 self-start shrink-0" data-node-id="266:342" data-name="Card 1">
            <div className="h-[27px] relative shrink-0 w-[33px]" data-node-id="266:343" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <div className="relative shrink-0 w-full" data-node-id="266:344" data-name="Heading 3">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8.195px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="266:345">
                  <p className="leading-[33.6px] mb-0">Pédagogie</p>
                  <p className="leading-[33.6px]">Active</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="266:346" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[0.69px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="266:347">
                  <p className="leading-[25.6px] mb-0">Apprentissage par projet</p>
                  <p className="leading-[25.6px] mb-0">simulant des situations</p>
                  <p className="leading-[25.6px]">{`réelles d'atelier industriel.`}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border border-[rgba(213,195,188,0.1)] border-solid col-2 content-stretch flex flex-col gap-[7.1px] items-start justify-self-stretch pb-[58.59px] pt-[33px] px-[33px] relative row-1 self-start shrink-0" data-node-id="266:348" data-name="Card 2">
            <div className="h-[27.759px] relative shrink-0 w-[27.048px]" data-node-id="266:349" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <div className="relative shrink-0 w-full" data-node-id="266:350" data-name="Heading 3">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8.195px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="266:351">
                  <p className="leading-[33.6px] mb-0">Réparation</p>
                  <p className="leading-[33.6px]">High-Tech</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="266:352" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[0.69px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="266:353">
                  <p className="leading-[25.6px] mb-0">Maîtrise des techniques de</p>
                  <p className="leading-[25.6px] mb-0">débosselage et de</p>
                  <p className="leading-[25.6px]">restructuration châssis.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border border-[rgba(213,195,188,0.1)] border-solid col-3 content-stretch flex flex-col gap-[6.9px] items-start justify-self-stretch p-[33px] relative row-1 self-start shrink-0" data-node-id="266:354" data-name="Card 3">
            <div className="h-[28.5px] relative shrink-0 w-[24px]" data-node-id="266:355" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <div className="relative shrink-0 w-full" data-node-id="266:356" data-name="Heading 3">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8.395px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="266:357">
                  <p className="leading-[33.6px] mb-0">{`Peinture &`}</p>
                  <p className="leading-[33.6px]">Finition</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="266:358" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="266:359">
                  <p className="leading-[25.6px] mb-0">Utilisation des dernières</p>
                  <p className="leading-[25.6px] mb-0">technologies de</p>
                  <p className="leading-[25.6px] mb-0">colorimétrie et</p>
                  <p className="leading-[25.6px]">{`d'application.`}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border border-[rgba(213,195,188,0.1)] border-solid col-4 content-stretch flex flex-col gap-[7.1px] items-start justify-self-stretch pb-[92.19px] pt-[33px] px-[33px] relative row-1 self-start shrink-0" data-node-id="266:360" data-name="Card 4">
            <div className="h-[28.5px] relative shrink-0 w-[30px]" data-node-id="266:361" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <div className="relative shrink-0 w-full" data-node-id="266:362" data-name="Heading 3">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8.9px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="266:363">
                  <p className="leading-[33.6px]">Employabilité</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="266:364" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[0.685px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="266:365">
                  <p className="leading-[25.6px] mb-0">Un réseau de partenaires</p>
                  <p className="leading-[25.6px] mb-0">industriels pour une</p>
                  <p className="leading-[25.6px]">insertion immédiate.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function IsepDiamniadioCpa() {
  return (
    <div className="bg-white relative size-full" data-node-id="529:10313" data-name="ISEP Diamniadio - CPA">
      <div className="absolute h-[3280px] left-0 right-0 top-[67px]" data-node-id="529:10314" data-name="Main">
        <div className="absolute content-stretch flex h-[765px] items-center justify-center left-0 overflow-clip right-0 top-[15px]" data-node-id="529:10315" data-name="Hero Section">
          <div className="absolute bg-[#4b2a1a] content-stretch flex flex-col inset-0 items-start justify-center" data-node-id="529:10316" data-name="Background">
            <div className="aspect-[1328/789] relative shrink-0 w-full" data-node-id="529:10317" data-name="image 16">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage16} />
            </div>
          </div>
          <div className="absolute bg-gradient-to-r from-[#4b2a1a] inset-0 to-[rgba(75,42,26,0)] via-1/2 via-[rgba(75,42,26,0.8)]" data-node-id="529:10318" data-name="Gradient" />
        </div>
        <div className="absolute bg-[#f3f3f3] content-stretch flex flex-col items-start left-0 p-[64px] right-0 top-[1375px]" data-node-id="529:10319" data-name="Skills Section">
          <div className="gap-x-[64px] gap-y-[64px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_500px] max-w-[1280px] relative shrink-0 w-full" data-node-id="529:10320" data-name="Container">
            <div className="col-1 content-stretch flex flex-col gap-[32.01px] items-start justify-self-stretch relative row-1 self-center shrink-0" data-node-id="529:10321" data-name="Container">
              <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="529:10322" data-name="Heading 2">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[48px] w-full" data-node-id="529:10323">
                  <p className="leading-[57.6px]">Compétences Métiers</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="529:10324" data-name="Container">
                <div className="bg-white content-stretch flex gap-[16px] items-center p-[16px] relative rounded-[2px] shrink-0 w-full" data-node-id="529:10325" data-name="Background">
                  <div className="bg-[#4b2a1a] content-stretch flex items-center justify-center relative rounded-[2px] shrink-0 size-[48px]" data-node-id="529:10326" data-name="Background">
                    <div className="h-[19.05px] relative shrink-0 w-[18px]" data-node-id="529:10327" data-name="Container">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer5} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0" data-node-id="529:10329" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:10330" data-name="Heading 4">
                      <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] whitespace-nowrap" data-node-id="529:10331">
                        <p className="leading-[33.6px]">Préparation de surface</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="529:10332" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] whitespace-nowrap" data-node-id="529:10333">
                        <p className="leading-[25.6px]">Maîtrise du ponçage, masticage et apprêtage robotisé.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white content-stretch flex gap-[16px] items-center p-[16px] relative rounded-[2px] shrink-0 w-full" data-node-id="529:10334" data-name="Background">
                  <div className="bg-[#4b2a1a] content-stretch flex items-center justify-center relative rounded-[2px] shrink-0 size-[48px]" data-node-id="529:10335" data-name="Background">
                    <div className="h-[16px] relative shrink-0 w-[20px]" data-node-id="529:10336" data-name="Container">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer6} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[3.01px] items-start relative shrink-0" data-node-id="529:10338" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:10339" data-name="Heading 4">
                      <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] whitespace-nowrap" data-node-id="529:10340">
                        <p className="leading-[33.6px]">{`Soudage & Assemblage`}</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="529:10341" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] whitespace-nowrap" data-node-id="529:10342">
                        <p className="leading-[25.6px]">Techniques avancées de soudure par points et brasage.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white content-stretch flex gap-[16px] items-center p-[16px] relative rounded-[2px] shrink-0 w-full" data-node-id="529:10343" data-name="Background">
                  <div className="bg-[#4b2a1a] content-stretch flex items-center justify-center relative rounded-[2px] shrink-0 size-[48px]" data-node-id="529:10344" data-name="Background">
                    <div className="h-[21px] relative shrink-0 w-[22px]" data-node-id="529:10345" data-name="Container">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer7} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0" data-node-id="529:10347" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:10348" data-name="Heading 4">
                      <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] whitespace-nowrap" data-node-id="529:10349">
                        <p className="leading-[33.6px]">Contrôle Qualité</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="529:10350" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] whitespace-nowrap" data-node-id="529:10351">
                        <p className="leading-[25.6px]">Vérification de la conformité et des finitions premium.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0)] col-2 content-stretch flex flex-col items-start justify-self-stretch overflow-clip relative rounded-[8px] row-1 self-center shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] shrink-0" data-node-id="529:10352" data-name="Overlay+Shadow">
              <div className="h-[500px] overflow-clip relative shrink-0 w-full" data-node-id="529:10353" data-name="Atelier Peinture">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-full left-[-18.6%] max-w-none top-0 w-[137.2%]" src={imgAtelierPeinture} />
                </div>
                <div className="absolute h-[573px] left-[-275px] top-[-73px] w-[984px]" data-node-id="529:10354" data-name="image 22">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage22} />
                </div>
              </div>
              <div className="absolute bg-gradient-to-t from-[rgba(50,22,7,0.6)] inset-0 to-[rgba(50,22,7,0)]" data-node-id="529:10355" data-name="Gradient" />
              <div className="absolute bottom-[32px] content-stretch flex flex-col items-start left-[32px]" data-node-id="529:10356" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:10357" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-white whitespace-nowrap" data-node-id="529:10358">
                    <p className="leading-[24px]">Atelier Certifié Diamniadio</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start opacity-80 relative shrink-0 w-full" data-node-id="529:10359" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap" data-node-id="529:10360">
                    <p className="leading-[24px]">Équipements de pointe conformes aux standards européens.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-[#321607] content-stretch flex flex-col items-start left-0 pb-[64px] pt-[63px] right-[-5px] top-[2921px]" data-node-id="529:10361" data-name="Section - Tech & Equipment">
          <div className="content-stretch flex flex-col gap-[32.01px] items-start max-w-[1280px] px-[64px] relative shrink-0 w-full" data-node-id="529:10362" data-name="Container">
            <div className="content-stretch flex flex-col items-center pb-[0.59px] relative shrink-0 w-full" data-node-id="529:10363" data-name="Heading 2">
              <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[48px] text-center text-white whitespace-nowrap" data-node-id="529:10364">
                <p className="leading-[57.6px]">Infrastructures de Pointe</p>
              </div>
            </div>
            <div className="h-[132px] relative shrink-0 w-full" data-node-id="529:10365" data-name="Container">
              <div className="-translate-x-1/2 absolute border border-[rgba(255,255,255,0.2)] border-solid bottom-[74px] content-stretch flex gap-[7.99px] items-center left-[calc(50%-312.82px)] px-[33px] py-[17px] rounded-[12px] top-0" data-node-id="529:10366" data-name="Border">
                <div className="h-[17px] relative shrink-0 w-[20px]" data-node-id="529:10367" data-name="Container">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer8} />
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:10369">
                  <p className="leading-[24px]">Cabines de Peinture Pressurisées</p>
                </div>
              </div>
              <div className="-translate-x-1/2 absolute border border-[rgba(255,255,255,0.2)] border-solid bottom-[74px] content-stretch flex gap-[8px] items-center left-[calc(50%+21.9px)] px-[33px] py-[17px] rounded-[12px] top-0" data-node-id="529:10370" data-name="Border">
                <div className="relative shrink-0 size-[17.975px]" data-node-id="529:10371" data-name="Container">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer9} />
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:10373">
                  <p className="leading-[24px]">Pistolets Haute Précision</p>
                </div>
              </div>
              <div className="-translate-x-1/2 absolute border border-[rgba(255,255,255,0.2)] border-solid bottom-[74px] content-stretch flex gap-[8px] items-center left-[calc(50%+334.72px)] px-[33px] py-[17px] rounded-[12px] top-0" data-node-id="529:10374" data-name="Border">
                <div className="h-[20px] relative shrink-0 w-[16px]" data-node-id="529:10375" data-name="Container">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer10} />
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:10377">
                  <p className="leading-[24px]">Bancs de Redressage Laser</p>
                </div>
              </div>
              <div className="-translate-x-1/2 absolute border border-[rgba(255,255,255,0.2)] border-solid bottom-0 content-stretch flex gap-[8px] items-center left-[calc(50%-0.01px)] px-[33px] py-[17px] rounded-[12px] top-[74px]" data-node-id="529:10378" data-name="Border">
                <div className="h-[18px] relative shrink-0 w-[18.057px]" data-node-id="529:10379" data-name="Container">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer11} />
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:10381">
                  <p className="leading-[24px]">Laboratoires de Colorimétrie</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-[#321607] content-stretch flex flex-col items-start left-0 overflow-clip py-[64px] top-[2010px] w-[1441px]" data-node-id="529:10382" data-name="Timeline Section">
          <div className="absolute flex inset-[0_-24.21%_0.23px_75.79%] items-center justify-center" data-node-id="529:10383" style={{ containerType: "size" }}>
            <div className="flex-none h-[hypot(-31.1644cqw,100cqh)] skew-x-[-13.43deg] w-[68.8356cqw]">
              <div className="bg-[rgba(124,87,46,0.05)] relative size-full" data-name="Overlay" />
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[64px] items-start max-w-[1280px] px-[64px] relative shrink-0 w-full" data-node-id="529:10384" data-name="Container">
            <div className="border-[#7c572e] border-l-4 border-solid content-stretch flex flex-col items-start pl-[20px] relative shrink-0 w-full" data-node-id="529:10385" data-name="Heading 2">
              <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-bold justify-center leading-[0] relative shrink-0 text-[64px] text-white tracking-[-1.28px] whitespace-nowrap" data-node-id="529:10386">
                <p className="leading-[70.4px]">Cursus Académique</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[32px] items-start max-w-[768px] relative shrink-0 w-[768px]" data-node-id="529:10387" data-name="Container">
              <div className="border-[rgba(255,255,255,0.2)] border-l border-solid content-stretch flex flex-col gap-[8px] items-start pb-[32px] pl-[65px] relative shrink-0 w-full" data-node-id="529:10388" data-name="VerticalBorder">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[14px] tracking-[1.4px] uppercase whitespace-nowrap" data-node-id="529:10389">
                  <p className="leading-[20px]">SEMESTRE 01</p>
                </div>
                <div className="relative shrink-0 w-full" data-node-id="529:10390" data-name="Heading 3">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[32px] text-white w-full" data-node-id="529:10391">
                      <p className="leading-[41.6px]">{`Bases & Fondations`}</p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full" data-node-id="529:10392" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.6)] w-full" data-node-id="529:10393">
                      <p className="leading-[24px] mb-0">Électricité générale, électronique analogique de base et introduction aux outils de mesure</p>
                      <p className="leading-[24px]">(Multimètres, alimentations stabilisées).</p>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#7c572e] left-[-8px] rounded-[12px] size-[16px] top-0" data-node-id="529:10394" data-name="Background">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                    <div className="bg-[rgba(255,255,255,0)] relative rounded-[12px] shadow-[0px_0px_0px_4px_#321607] shrink-0 size-[16px]" data-node-id="529:10395" data-name="Overlay+Shadow" />
                  </div>
                </div>
              </div>
              <div className="border-[rgba(255,255,255,0.2)] border-l border-solid content-stretch flex flex-col gap-[8px] items-start pb-[32px] pl-[65px] relative shrink-0 w-full" data-node-id="529:10396" data-name="VerticalBorder">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] tracking-[1.4px] uppercase whitespace-nowrap" data-node-id="529:10397">
                  <p className="leading-[20px]">SEMESTRE 02</p>
                </div>
                <div className="relative shrink-0 w-full" data-node-id="529:10398" data-name="Heading 3">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[32px] text-white w-full" data-node-id="529:10399">
                      <p className="leading-[41.6px]">{`Systèmes & Diagnostic`}</p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full" data-node-id="529:10400" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.6)] w-full" data-node-id="529:10401">
                      <p className="leading-[24px] mb-0">Étude des capteurs/actionneurs et méthodologies de recherche de pannes sur bancs</p>
                      <p className="leading-[24px]">{`d'essais réels.`}</p>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white left-[-8px] rounded-[12px] size-[16px] top-0" data-node-id="529:10402" data-name="Background">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                    <div className="bg-[rgba(255,255,255,0)] relative rounded-[12px] shadow-[0px_0px_0px_4px_#321607] shrink-0 size-[16px]" data-node-id="529:10403" data-name="Overlay+Shadow" />
                  </div>
                </div>
              </div>
              <div className="border-[rgba(255,255,255,0.2)] border-l border-solid content-stretch flex flex-col gap-[8px] items-start pb-[32px] pl-[65px] relative shrink-0 w-full" data-node-id="529:10404" data-name="VerticalBorder">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] tracking-[1.4px] uppercase whitespace-nowrap" data-node-id="529:10405">
                  <p className="leading-[20px]">SEMESTRE 03</p>
                </div>
                <div className="relative shrink-0 w-full" data-node-id="529:10406" data-name="Heading 3">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[32px] text-white w-full" data-node-id="529:10407">
                      <p className="leading-[41.6px]">{`Injection & CAN Bus`}</p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full" data-node-id="529:10408" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.6)] w-full" data-node-id="529:10409">
                      <p className="leading-[24px]">{`Réseaux multiplexés complexes et programmation des stratégies d'injection électronique.`}</p>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white left-[-8px] rounded-[12px] size-[16px] top-0" data-node-id="529:10410" data-name="Background">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                    <div className="bg-[rgba(255,255,255,0)] relative rounded-[12px] shadow-[0px_0px_0px_4px_#321607] shrink-0 size-[16px]" data-node-id="529:10411" data-name="Overlay+Shadow" />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start pl-[64px] relative shrink-0 w-full" data-node-id="529:10412" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#fecb98] text-[14px] tracking-[1.4px] uppercase whitespace-nowrap" data-node-id="529:10413">
                  <p className="leading-[20px]">SEMESTRE 04</p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:10414" data-name="Heading 3">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[32px] text-white w-full" data-node-id="529:10415">
                    <p className="leading-[41.6px]">{`Projet Pro & Stage`}</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:10416" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.6)] w-full" data-node-id="529:10417">
                    <p className="leading-[24px]">{`Immersion en entreprise de 4 mois et soutenance d'un projet de fin d'études technologique.`}</p>
                  </div>
                </div>
                <div className="absolute bg-[#fecb98] content-stretch flex flex-col items-start left-[-8px] rounded-[12px] size-[16px] top-0" data-node-id="529:10418" data-name="Background">
                  <div className="bg-[rgba(255,255,255,0)] relative rounded-[12px] shadow-[0px_0px_0px_4px_#321607] shrink-0 size-[16px]" data-node-id="529:10419" data-name="Overlay+Shadow" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <PresentationSection className="absolute bg-[#f9f9f9] content-stretch flex flex-col h-[595px] items-start left-0 pb-[64px] pt-[63px] px-[64px] top-[780px] w-[1440px]" />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[64px] max-w-[672px] right-[calc(40%+128px)] top-[293px]" data-node-id="529:10421" data-name="Container">
        <div className="bg-[rgba(124,87,46,0.2)] border border-[rgba(124,87,46,0.3)] border-solid content-stretch flex items-start px-[13px] py-[5px] relative rounded-[12px] shrink-0" data-node-id="529:10422" data-name="Overlay+Border">
          <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#c0907a] text-[14px] tracking-[0.7px] uppercase w-[199.56px]" data-node-id="529:10423">
            <p className="leading-[14px]">PÔLE AUTOMOBILE</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:10424" data-name="Heading 1">
          <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-bold justify-center leading-[0] relative shrink-0 text-[64px] text-shadow-[0px_2px_4px_rgba(0,0,0,0.3)] text-white tracking-[-1.28px] w-[770px] whitespace-pre-wrap" data-node-id="529:10425">
            <p className="leading-[80px] mb-0">{`Froid & `}</p>
            <p className="leading-[80px] text-[#efbd8b]">{`Climatisation `}</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[735px]" data-node-id="529:10426" data-name="Container">
          <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-[rgba(255,255,255,0.8)] w-full" data-node-id="529:10427">
            <p className="leading-[28.8px] mb-0">{`Maîtrisez les flux thermiques du futur. Une formation d'élite`}</p>
            <p className="leading-[28.8px] mb-0">alliant rigueur thermodynamique et innovation</p>
            <p className="leading-[28.8px]">{`environnementale au service de l'industrie.`}</p>
          </div>
        </div>
        <div className="content-stretch flex gap-[16px] items-start pt-[48px] relative shrink-0 w-full" data-node-id="529:10428" data-name="Container">
          <div className="bg-[var(--color-3,#c89a6b)] content-stretch drop-shadow-[0px_0px_10px_rgba(200,154,107,0.15)] flex flex-col items-start px-[32px] py-[16px] relative rounded-[39px] self-stretch shrink-0" data-node-id="529:10429" data-name="Link">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#301406] text-[14px] tracking-[0.7px] whitespace-nowrap" data-node-id="529:10430">
              <p className="leading-[14px]">Découvrir le programme</p>
            </div>
          </div>
          <div className="backdrop-blur-[2px] border border-[rgba(255,255,255,0.3)] border-solid content-stretch flex flex-col items-start px-[33px] py-[17px] relative rounded-[40px] self-stretch shrink-0" data-node-id="529:10431" data-name="Link">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white tracking-[0.7px] whitespace-nowrap" data-node-id="529:10432">
              <p className="leading-[14px]">Postuler maintenant</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#f9f9f9] content-stretch flex flex-col items-start left-0 p-[64px] right-0 top-[4079px]" data-node-id="529:10433" data-name="Section - FAQ & Contact Form">
        <div className="gap-x-[64px] gap-y-[64px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_426px] relative shrink-0 w-full" data-node-id="529:10434" data-name="Container">
          <div className="col-1 content-stretch flex flex-col gap-[32.01px] items-start justify-self-stretch pb-[181.4px] relative row-1 self-start shrink-0" data-node-id="529:10435" data-name="Container">
            <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="529:10436" data-name="Heading 2">
              <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[48px] w-full" data-node-id="529:10437">
                <p className="leading-[57.6px]">Questions fréquentes</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="529:10438" data-name="Container">
              <div className="border-[rgba(50,22,7,0.1)] border-b border-solid content-stretch flex flex-col items-start pb-[17px] relative shrink-0 w-full" data-node-id="529:10439" data-name="Details">
                <div className="relative shrink-0 w-full" data-node-id="529:10440" data-name="Slot → Summary">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] whitespace-nowrap" data-node-id="529:10441">
                      <p className="leading-[24px]">{`Quels sont les prérequis pour intégrer l'APD ?`}</p>
                    </div>
                    <div className="h-[7.4px] relative shrink-0 w-[12px]" data-node-id="529:10442" data-name="Container">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer12} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-[rgba(50,22,7,0.1)] border-b border-solid content-stretch flex flex-col items-start pb-[17px] relative shrink-0 w-full" data-node-id="529:10444" data-name="Details">
                <div className="relative shrink-0 w-full" data-node-id="529:10445" data-name="Slot → Summary">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] whitespace-nowrap" data-node-id="529:10446">
                      <p className="leading-[24px]">La formation est-elle disponible en alternance ?</p>
                    </div>
                    <div className="h-[7.4px] relative shrink-0 w-[12px]" data-node-id="529:10447" data-name="Container">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer12} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-[rgba(50,22,7,0.1)] border-b border-solid content-stretch flex flex-col items-start pb-[17px] relative shrink-0 w-full" data-node-id="529:10449" data-name="Details">
                <div className="relative shrink-0 w-full" data-node-id="529:10450" data-name="Slot → Summary">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] whitespace-nowrap" data-node-id="529:10451">
                      <p className="leading-[24px]">Quels diplômes sont délivrés ?</p>
                    </div>
                    <div className="h-[7.4px] relative shrink-0 w-[12px]" data-node-id="529:10452" data-name="Container">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer12} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-2 h-[327px] justify-self-start relative row-1 self-start shrink-0 w-[491px]" data-node-id="529:10454" data-name="image 21">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage21} />
          </div>
        </div>
      </div>
      <div className="absolute bg-[#f3f3f3] content-stretch flex flex-col items-start left-0 pb-[64px] pt-[63px] right-0 top-[3380px]" data-node-id="529:10455" data-name="Section - Career Outcomes">
        <div className="content-stretch flex flex-col gap-[64px] items-start px-[64px] relative shrink-0 w-full" data-node-id="529:10456" data-name="Container">
          <div className="content-stretch flex flex-col items-center pb-[0.59px] relative shrink-0 w-full" data-node-id="529:10457" data-name="Heading 2">
            <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[48px] text-center whitespace-nowrap" data-node-id="529:10458">
              <p className="leading-[57.6px]">Débouchés Professionnels</p>
            </div>
          </div>
          <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[_383.19px] relative shrink-0 w-full" data-node-id="529:10459" data-name="Container">
            <div className="bg-white border-[#7c572e] border-b-4 border-solid col-1 content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[16px] items-center justify-self-stretch pb-[68px] pt-[64px] px-[64px] relative rounded-[8px] row-1 self-start shrink-0" data-node-id="529:10460" data-name="Background+HorizontalBorder+Shadow">
              <div className="bg-[rgba(254,203,152,0.2)] relative rounded-[12px] shrink-0 size-[64px]" data-node-id="529:10461" data-name="Overlay">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
                  <div className="h-[22.5px] relative shrink-0 w-[27.375px]" data-node-id="529:10462" data-name="Container">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer13} />
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="529:10464" data-name="Heading 3">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[15.3px] relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] text-center whitespace-nowrap" data-node-id="529:10465">
                    <p className="leading-[33.6px] mb-0">Technicien</p>
                    <p className="leading-[33.6px]">Électronique</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="529:10466" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] text-center whitespace-nowrap" data-node-id="529:10467">
                    <p className="leading-[24px] mb-0">Expert en maintenance et</p>
                    <p className="leading-[24px] mb-0">réparation des calculateurs de</p>
                    <p className="leading-[24px]">bord.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white border-[#321607] border-b-4 border-solid col-2 content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[16px] items-center justify-self-stretch pb-[101.59px] pt-[64px] px-[64px] relative rounded-[8px] row-1 self-start shrink-0" data-node-id="529:10468" data-name="Background+HorizontalBorder+Shadow">
              <div className="bg-[rgba(255,219,204,0.2)] relative rounded-[12px] shrink-0 size-[64px]" data-node-id="529:10469" data-name="Overlay">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
                  <div className="relative shrink-0 size-[25px]" data-node-id="529:10470" data-name="Container">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer14} />
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="529:10472" data-name="Heading 3">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[16px] relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] text-center whitespace-nowrap" data-node-id="529:10473">
                    <p className="leading-[33.6px]">Diagnosticien</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="529:10474" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] text-center whitespace-nowrap" data-node-id="529:10475">
                    <p className="leading-[24px] mb-0">Spécialiste de la détection de</p>
                    <p className="leading-[24px] mb-0">pannes complexes</p>
                    <p className="leading-[24px]">multiplexées.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white border-[#7c572e] border-b-4 border-solid col-3 content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[16px] items-center justify-self-stretch pb-[68px] pt-[64px] px-[64px] relative rounded-[8px] row-1 self-start shrink-0" data-node-id="529:10476" data-name="Background+HorizontalBorder+Shadow">
              <div className="bg-[rgba(254,203,152,0.2)] relative rounded-[12px] shrink-0 size-[64px]" data-node-id="529:10477" data-name="Overlay">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
                  <div className="h-[22.5px] relative shrink-0 w-[25px]" data-node-id="529:10478" data-name="Container">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer15} />
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="529:10480" data-name="Heading 3">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[15.3px] relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] text-center whitespace-nowrap" data-node-id="529:10481">
                    <p className="leading-[33.6px] mb-0">Spécialiste</p>
                    <p className="leading-[33.6px]">Systèmes</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="529:10482" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] text-center whitespace-nowrap" data-node-id="529:10483">
                    <p className="leading-[24px] mb-0">Intégrateur de nouvelles</p>
                    <p className="leading-[24px] mb-0">technologies et ADAS</p>
                    <p className="leading-[24px]">embarqués.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <MainFooterBody className="absolute bg-[#321607] h-[1155px] left-0 overflow-clip top-[4707px] w-[1440px]" />
      <TopNavBar className="absolute backdrop-blur-[6px] bg-white border-[rgba(213,195,188,0.3)] border-b border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col items-start left-0 pb-px top-px w-[1440px]" />
    </div>
  );
}
