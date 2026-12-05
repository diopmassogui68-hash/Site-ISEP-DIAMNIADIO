import {sitePath} from './routes.js';
const imgRectangle1 = "./assets/f6ebc55b-f7d5-4211-bfa9-98d3a55a8362.png";
const imgContainer = "./assets/d945697e-e6d4-485a-a595-53b202e7b4d8.svg";
const imgTikTok = "./assets/4a4fe384-1d08-4e03-a40e-cde4b9f88493.png";
const imgYouTube = "./assets/ed0d3110-490e-4e3d-994b-15dac0f77728.png";
const imgFacebook = "./assets/20be8d4d-418c-4cca-979a-ff375df0e034.png";
const imgLinkedIn = "./assets/e71797a4-c697-4480-b81a-3caf2f46a5f1.png";
const imgContainer1 = "./assets/d52f00b8-dada-4b99-a4fe-7c47b43c9795.svg";
const imgContainer2 = "./assets/ab8fc3f8-e80e-4ca4-a729-33baa4119501.svg";
const imgContainer3 = "./assets/19492d17-be56-4181-931d-5d1b601fa731.svg";
const imgContainer4 = "./assets/c1adcfa9-df3d-4f25-8507-3ff6507772c6.svg";
const imgImage16 = "./assets/12a6bcdd-d37f-45e2-bae7-77f3c63371b6.png";
const imgImage19 = "./assets/178c82c3-d5fb-4abe-83b0-836c9fa21979.png";
const imgImage21 = "./assets/03159b6a-4696-4470-8129-a45f4117d3a0.png";
const imgIcon = "./assets/17f01914-6ccb-4898-abc4-2223914e3e0b.svg";
const imgIcon1 = "./assets/c57d0792-ef2b-4adb-bf71-a4f9f25da680.svg";
const imgIcon2 = "./assets/f1e22bd1-a2d3-47fa-b898-b2004fe6e1ab.svg";
const imgIcon3 = "./assets/20b9fd5a-5d31-45f3-ad8f-a888f1f916c4.svg";
const imgContainer5 = "./assets/e6ecde18-842c-4e15-857e-4860cfcaa67e.svg";
const imgContainer6 = "./assets/687941bd-f8e8-4b9c-83a8-331bbb2d333d.svg";
const imgOverlay = "./assets/35451a1d-a6a7-4ed2-b35c-3934ae89f7ad.svg";
const imgContainer7 = "./assets/21190e2d-b931-4abe-b106-ca4618408c22.svg";
const imgContainer8 = "./assets/604041fd-4539-40a5-8a29-a0f8d75931c2.svg";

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

export default function IsepDiamniadioAssc() {
  return (
    <div className="bg-white relative size-full" data-node-id="529:9612" data-name="ISEP Diamniadio - ASSC">
      <div className="absolute h-[5793px] left-0 right-0 top-[67px]" data-node-id="529:9613" data-name="Main">
        <div className="absolute content-stretch flex h-[770px] items-center justify-center left-0 overflow-clip right-0 top-[10.41px]" data-node-id="529:9614" data-name="Hero Section">
          <div className="absolute bg-[#4b2a1a] content-stretch flex flex-col inset-0 items-start justify-center" data-node-id="529:9615" data-name="Background">
            <div className="aspect-[1328/789] relative shrink-0 w-full" data-node-id="529:9616" data-name="image 16">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage16} />
            </div>
          </div>
          <div className="absolute bg-gradient-to-r from-[#4b2a1a] inset-0 to-[rgba(75,42,26,0)] via-1/2 via-[rgba(75,42,26,0.8)]" data-node-id="529:9617" data-name="Gradient" />
        </div>
        <div className="absolute bg-[#f9f9f9] content-stretch flex flex-col items-start left-0 p-[64px] right-0 top-[3216px]" data-node-id="529:9618" data-name="Section - Projets & Débouchés">
          <div className="gap-x-[64px] gap-y-[64px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_567.97px] relative shrink-0 w-full" data-node-id="529:9619" data-name="Container">
            <div className="col-1 content-stretch flex flex-col gap-[32px] items-start relative row-1 self-start shrink-0 w-[544px]" data-node-id="529:9620" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9621" data-name="Heading 2">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[48px] w-full" data-node-id="529:9622">
                  <p className="leading-[57.6px] mb-0">Débouchés de</p>
                  <p className="leading-[57.6px]">Carrière</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="529:9623" data-name="Container">
                <div className="bg-white border-[#c89a6b] border-l-4 border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col items-start pl-[28px] pr-[24px] py-[24px] relative rounded-br-[8px] rounded-tr-[8px] shrink-0 w-full" data-node-id="529:9624" data-name="Background+VerticalBorder+Shadow">
                  <div className="relative shrink-0 w-full" data-node-id="529:9625" data-name="Heading 4">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="529:9626">
                        <p className="leading-[33.6px]">Développeur Back-End</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full" data-node-id="529:9627" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="529:9628">
                        <p className="leading-[24px] mb-0">Concevoir les structures logicielles au cœur des applications</p>
                        <p className="leading-[24px]">métiers.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white border-[#321607] border-l-4 border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[0.01px] items-start pl-[28px] pr-[24px] py-[24px] relative rounded-br-[8px] rounded-tr-[8px] shrink-0 w-full" data-node-id="529:9629" data-name="Background+VerticalBorder+Shadow">
                  <div className="relative shrink-0 w-full" data-node-id="529:9630" data-name="Heading 4">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="529:9631">
                        <p className="leading-[33.6px]">Ingénieur Cloud</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full" data-node-id="529:9632" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="529:9633">
                        <p className="leading-[24px] mb-0">Gérer et optimiser les infrastructures dématérialisées à grande</p>
                        <p className="leading-[24px]">échelle.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white border-[#83746e] border-l-4 border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col items-start pl-[28px] pr-[24px] py-[24px] relative rounded-br-[8px] rounded-tr-[8px] shrink-0 w-full" data-node-id="529:9634" data-name="Background+VerticalBorder+Shadow">
                  <div className="relative shrink-0 w-full" data-node-id="529:9635" data-name="Heading 4">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="529:9636">
                        <p className="leading-[33.6px]">Architecte API</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full" data-node-id="529:9637" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="529:9638">
                        <p className="leading-[24px] mb-0">Standardiser les échanges de données entre services</p>
                        <p className="leading-[24px]">hétérogènes.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0)] col-2 content-stretch flex flex-col items-start justify-center justify-self-stretch overflow-clip relative rounded-[16px] row-1 self-start shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] shrink-0" data-node-id="529:9639" data-name="Overlay+Shadow">
              <div className="h-[635px] relative shrink-0 w-[545px]" data-node-id="529:9640" data-name="image 19">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[128.77%] left-[-0.03%] max-w-none top-[0.09%] w-full" src={imgImage19} />
                </div>
              </div>
              <div className="absolute bg-gradient-to-t content-stretch flex from-[rgba(50,22,7,0.9)] inset-[0_0_0.03px_0] items-end p-[32px] to-[rgba(50,22,7,0)]" data-node-id="529:9642" data-name="Background">
                <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="529:9643" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9644" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal italic justify-center leading-[0] relative shrink-0 text-[18px] text-white whitespace-nowrap" data-node-id="529:9645">
                      <p className="leading-[28px] mb-0">{`"L'ISEP m'a donné les clés pour intégrer une Fintech`}</p>
                      <p className="leading-[28px] mb-0">{`dès ma sortie d'études grâce à la formation orientée`}</p>
                      <p className="leading-[28px]">{`micro-services."`}</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9646" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#c89a6b] text-[14px] tracking-[1.4px] uppercase whitespace-nowrap" data-node-id="529:9647">
                      <p className="leading-[20px]">Massouda dieng — APD 2023</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-[#f9f9f9] content-stretch flex flex-col items-start left-0 py-[64px] right-0 top-[840px]" data-node-id="529:9648" data-name="Presentation Section">
          <div className="content-stretch flex flex-col gap-[64.01px] items-start max-w-[1280px] px-[64px] relative shrink-0 w-full" data-node-id="529:9649" data-name="Container">
            <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-node-id="529:9650" data-name="Container">
              <div className="content-stretch flex flex-col gap-[14.805px] items-start max-w-[672px] relative shrink-0" data-node-id="529:9651" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9652" data-name="Heading 2">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[32px] whitespace-nowrap" data-node-id="529:9653">
                    <p className="leading-[41.6px]">Objectifs Pédagogiques</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9654" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] whitespace-nowrap" data-node-id="529:9655">
                    <p className="leading-[25.6px] mb-0">Conçu pour répondre aux exigences des infrastructures critiques, ce programme</p>
                    <p className="leading-[25.6px]">fusionne rigueur académique et expertise technique industrielle.</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[32px] items-start relative shrink-0" data-node-id="529:9656" data-name="Container">
                <div className="content-stretch flex flex-col gap-[0.01px] items-start relative self-stretch shrink-0" data-node-id="529:9657" data-name="Container">
                  <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="529:9658" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#c89a6b] text-[32px] text-center whitespace-nowrap" data-node-id="529:9659">
                      <p className="leading-[41.6px]">95%</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="529:9660" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[12px] text-center whitespace-nowrap" data-node-id="529:9661">
                      <p className="leading-[12px]">Insertion</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[0.01px] items-start relative self-stretch shrink-0" data-node-id="529:9662" data-name="Container">
                  <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="529:9663" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#c89a6b] text-[32px] text-center whitespace-nowrap" data-node-id="529:9664">
                      <p className="leading-[41.6px]">400h+</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="529:9665" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[12px] text-center whitespace-nowrap" data-node-id="529:9666">
                      <p className="leading-[12px]">Lab Work</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[_273.97px] relative shrink-0 w-full" data-node-id="529:9667" data-name="Container">
              <div className="bg-white border border-[rgba(50,22,7,0.05)] border-solid col-1 content-stretch flex flex-col gap-[7.1px] items-start justify-self-stretch p-[33px] relative row-1 self-start shrink-0" data-node-id="529:9668" data-name="Cards with subtle depth">
                <div className="h-[24px] relative shrink-0 w-[30px]" data-node-id="529:9669" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                </div>
                <div className="relative shrink-0 w-full" data-node-id="529:9670" data-name="Heading 3">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8.195px] relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="529:9671">
                      <p className="leading-[33.6px] mb-0">Admin</p>
                      <p className="leading-[33.6px]">Systèmes</p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full" data-node-id="529:9672" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[0.685px] relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="529:9673">
                      <p className="leading-[25.6px] mb-0">Maîtrise complète des</p>
                      <p className="leading-[25.6px] mb-0">environnements Linux et</p>
                      <p className="leading-[25.6px]">serveurs critiques.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white border border-[rgba(50,22,7,0.05)] border-solid col-2 content-stretch flex flex-col gap-[7.1px] items-start justify-self-stretch pb-[66.6px] pt-[33px] px-[33px] relative row-1 self-start shrink-0" data-node-id="529:9674" data-name="Background+Border">
                <div className="h-[30px] relative shrink-0 w-[24px]" data-node-id="529:9675" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
                </div>
                <div className="relative shrink-0 w-full" data-node-id="529:9676" data-name="Heading 3">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8.9px] relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="529:9677">
                      <p className="leading-[33.6px]">Cybersécurité</p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full" data-node-id="529:9678" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[0.685px] relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="529:9679">
                      <p className="leading-[25.6px] mb-0">Protection des actifs</p>
                      <p className="leading-[25.6px] mb-0">numériques et audits de</p>
                      <p className="leading-[25.6px]">sécurité avancés.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white border border-[rgba(50,22,7,0.05)] border-solid col-3 content-stretch flex flex-col gap-[7.1px] items-start justify-self-stretch p-[33px] relative row-1 self-start shrink-0" data-node-id="529:9680" data-name="Background+Border">
                <div className="h-[24px] relative shrink-0 w-[33px]" data-node-id="529:9681" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
                </div>
                <div className="relative shrink-0 w-full" data-node-id="529:9682" data-name="Heading 3">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8.195px] relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="529:9683">
                      <p className="leading-[33.6px] mb-0">Cloud</p>
                      <p className="leading-[33.6px]">Computing</p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full" data-node-id="529:9684" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[0.685px] relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="529:9685">
                      <p className="leading-[25.6px] mb-0">Déploiement et gestion</p>
                      <p className="leading-[25.6px] mb-0">{`d'architectures AWS et`}</p>
                      <p className="leading-[25.6px]">Azure.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white border border-[rgba(50,22,7,0.05)] border-solid col-4 content-stretch flex flex-col gap-[7.1px] items-start justify-self-stretch pb-[66.6px] pt-[33px] px-[33px] relative row-1 self-start shrink-0" data-node-id="529:9686" data-name="Background+Border">
                <div className="h-[28.575px] relative shrink-0 w-[27px]" data-node-id="529:9687" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
                </div>
                <div className="relative shrink-0 w-full" data-node-id="529:9688" data-name="Heading 3">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8.9px] relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="529:9689">
                      <p className="leading-[33.6px]">Virtualisation</p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full" data-node-id="529:9690" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[0.685px] relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="529:9691">
                      <p className="leading-[25.6px] mb-0">Optimisation des</p>
                      <p className="leading-[25.6px] mb-0">ressources via Docker et</p>
                      <p className="leading-[25.6px]">Kubernetes.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-white content-stretch flex flex-col items-start left-0 py-[64px] right-0 top-[1351.41px]" data-node-id="529:9692" data-name="Skills Section - Bento Grid style">
          <div className="content-stretch flex flex-col gap-[64.01px] items-start px-[64px] relative shrink-0 w-full" data-node-id="529:9693" data-name="Container">
            <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="529:9694" data-name="Heading 2">
              <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[32px] text-center whitespace-nowrap" data-node-id="529:9695">
                <p className="leading-[41.6px]">Compétences Métiers</p>
              </div>
            </div>
            <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[__196.78px_208.38px] relative shrink-0 w-full" data-node-id="529:9696" data-name="Container">
              <div className="bg-[#4b2a1a] col-3 content-stretch flex flex-col items-start justify-between justify-self-stretch p-[32px] relative row-1 self-start shrink-0" data-node-id="529:9697" data-name="Background">
                <div className="h-[31.5px] relative shrink-0 w-full" data-node-id="529:9698" data-name="Container">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer5} />
                </div>
                <div className="content-stretch flex flex-col gap-[6.8px] items-start relative shrink-0 w-full" data-node-id="529:9700" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9701" data-name="Heading 4">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[24px] text-white w-full" data-node-id="529:9702">
                      <p className="leading-[33.6px]">Sécurité Réseau</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9703" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.8)] w-full" data-node-id="529:9704">
                      <p className="leading-[25.6px] mb-0">Firewalls, VPN, IPS/IDS et sécurisation</p>
                      <p className="leading-[25.6px]">des protocoles de communication.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#f9f9f9] border border-[rgba(50,22,7,0.05)] border-solid col-1 content-stretch flex flex-col gap-[16px] items-start justify-self-stretch p-[33px] relative row-2 self-start shrink-0" data-node-id="529:9705" data-name="Background+Border">
                <div className="relative shrink-0 w-full" data-node-id="529:9706" data-name="Heading 4">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="529:9707">
                      <p className="leading-[33.6px]">Cloud Native</p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full" data-node-id="529:9708" data-name="List">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative size-full">
                    <div className="content-stretch flex gap-[8px] h-[25.59px] items-end pb-[0.79px] relative shrink-0 w-full" data-node-id="529:9709" data-name="Item">
                      <div className="relative shrink-0 size-[20px]" data-node-id="529:9710" data-name="Container">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer6} />
                      </div>
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] whitespace-nowrap" data-node-id="529:9712">
                        <p className="leading-[25.6px]">Orchestration Kubernetes</p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[8px] h-[25.59px] items-end pb-[0.8px] relative shrink-0 w-full" data-node-id="529:9713" data-name="Item">
                      <div className="relative shrink-0 size-[20px]" data-node-id="529:9714" data-name="Container">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer6} />
                      </div>
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] whitespace-nowrap" data-node-id="529:9716">
                        <p className="leading-[25.6px]">CI/CD Pipelines</p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[8px] h-[25.59px] items-end pb-[0.79px] relative shrink-0 w-full" data-node-id="529:9717" data-name="Item">
                      <div className="relative shrink-0 size-[20px]" data-node-id="529:9718" data-name="Container">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer6} />
                      </div>
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] whitespace-nowrap" data-node-id="529:9720">
                        <p className="leading-[25.6px]">Infrastructure as Code (Terraform)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#f9f9f9] border border-[rgba(50,22,7,0.05)] border-solid col-[2/span_2] content-stretch flex h-[208.38px] items-center justify-between justify-self-stretch p-[33px] relative row-2 shrink-0" data-node-id="529:9721" data-name="Background+Border">
                <div className="max-w-[448px] relative shrink-0" data-node-id="529:9722" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6.795px] items-start max-w-[inherit] relative size-full">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9723" data-name="Heading 4">
                      <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] whitespace-nowrap" data-node-id="529:9724">
                        <p className="leading-[33.6px]">{`Analyse Cyber & Forensic`}</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9725" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] whitespace-nowrap" data-node-id="529:9726">
                        <p className="leading-[25.6px] mb-0">Investigation numérique post-incident et gestion des</p>
                        <p className="leading-[25.6px]">vulnérabilités.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 size-[128px]" data-node-id="529:9727" data-name="Overlay">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgOverlay} />
                </div>
              </div>
              <div className="bg-[#f9f9f9] border border-[rgba(50,22,7,0.05)] border-solid col-[1/span_2] content-stretch flex flex-col gap-[16px] items-start justify-self-stretch overflow-clip pb-[94.19px] pt-[33px] px-[33px] relative row-1 self-start shrink-0" data-node-id="529:9729" data-name="Background+Border">
                <div className="relative shrink-0 w-full" data-node-id="529:9730" data-name="Heading 4">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="529:9731">
                      <p className="leading-[33.6px]">Infrastructures Hybrides</p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full" data-node-id="529:9732" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-start relative size-full">
                    <div className="bg-[rgba(50,22,7,0.05)] content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[2px] self-stretch shrink-0" data-node-id="529:9733" data-name="Overlay">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[12px] whitespace-nowrap" data-node-id="529:9734">
                        <p className="leading-[12px]">Administration Linux</p>
                      </div>
                    </div>
                    <div className="bg-[rgba(50,22,7,0.05)] content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[2px] self-stretch shrink-0" data-node-id="529:9735" data-name="Overlay">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[12px] whitespace-nowrap" data-node-id="529:9736">
                        <p className="leading-[12px]">Windows Server</p>
                      </div>
                    </div>
                    <div className="bg-[rgba(50,22,7,0.05)] content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[2px] self-stretch shrink-0" data-node-id="529:9737" data-name="Overlay">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[12px] whitespace-nowrap" data-node-id="529:9738">
                        <p className="leading-[12px]">{`AD & LDAP`}</p>
                      </div>
                    </div>
                    <div className="bg-[rgba(50,22,7,0.05)] content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[2px] self-stretch shrink-0" data-node-id="529:9739" data-name="Overlay">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[12px] whitespace-nowrap" data-node-id="529:9740">
                        <p className="leading-[12px]">Monitoring (Zabbix/Prometheus)</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-[0.41px] h-[95px] right-[-0.33px] w-[90px]" data-node-id="529:9741" data-name="Container">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer7} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-[#f9f9f9] content-stretch flex flex-col items-start left-0 py-[64px] right-0 top-[2014.41px]" data-node-id="529:9743" data-name="Section - Curriculum Timeline">
          <div className="content-stretch flex flex-col gap-[64.01px] items-start px-[64px] relative shrink-0 w-full" data-node-id="529:9744" data-name="Container">
            <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="529:9745" data-name="Heading 2">
              <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[32px] text-center whitespace-nowrap" data-node-id="529:9746">
                <p className="leading-[41.6px]">Parcours Académique</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[64px] items-start relative shrink-0 w-full" data-node-id="529:9747" data-name="Container">
              <div className="-translate-x-1/2 absolute bg-[rgba(75,42,26,0.1)] bottom-0 left-[calc(50%+0.5px)] top-0 w-px" data-node-id="529:9748" data-name="Vertical Divider" />
              <div className="h-[66px] relative shrink-0 w-full" data-node-id="529:9749" data-name="Semester 1">
                <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-0 pr-[24px] right-[51.74%] top-[calc(50%-0.01px)]" data-node-id="529:9750" data-name="Container">
                  <div className="content-stretch flex flex-col items-end mb-[-0.99px] relative shrink-0 w-full" data-node-id="529:9751" data-name="Heading 4">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] text-right whitespace-nowrap" data-node-id="529:9752">
                      <p className="leading-[33.6px]">Semestre 1</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-end pb-[0.59px] relative shrink-0 w-full" data-node-id="529:9753" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] text-right whitespace-nowrap" data-node-id="529:9754">
                      <p className="leading-[25.6px]">Fondamentaux des systèmes et réseaux informatiques.</p>
                    </div>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[51.74%] pl-[24px] right-0 top-1/2" data-node-id="529:9755" data-name="Container">
                  <div className="bg-white border border-[rgba(50,22,7,0.05)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-start p-[17px] relative rounded-[2px] shrink-0 w-full" data-node-id="529:9756" data-name="List">
                    <div className="relative shrink-0 w-full" data-node-id="529:9757" data-name="Item">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                        <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="529:9758">
                          <p className="leading-[14px]">• Architecture des ordinateurs</p>
                        </div>
                      </div>
                    </div>
                    <div className="relative shrink-0 w-full" data-node-id="529:9759" data-name="Item">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                        <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="529:9760">
                          <p className="leading-[14px]">{`• Protocoles TCP/IP & Routage`}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-[#c89a6b] content-stretch flex items-center justify-center left-[636px] rounded-[12px] size-[40px] top-1/2" data-node-id="529:9761" data-name="Background">
                  <div className="[word-break:break-word] flex flex-col font-['Nimbus_Sans'] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:9762">
                    <p className="leading-[24px]">1</p>
                  </div>
                </div>
              </div>
              <div className="h-[66px] relative shrink-0 w-full" data-node-id="529:9763" data-name="Semester 2">
                <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-0 pr-[24px] right-[51.74%] top-1/2" data-node-id="529:9764" data-name="Container">
                  <div className="bg-white border border-[rgba(50,22,7,0.05)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-start p-[17px] relative rounded-[2px] shrink-0 w-full" data-node-id="529:9765" data-name="List">
                    <div className="relative shrink-0 w-full" data-node-id="529:9766" data-name="Item">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                        <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="529:9767">
                          <p className="leading-[14px]">• Linux Advanced Admin</p>
                        </div>
                      </div>
                    </div>
                    <div className="relative shrink-0 w-full" data-node-id="529:9768" data-name="Item">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                        <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="529:9769">
                          <p className="leading-[14px]">{`• VMware & Hyper-V Essentials`}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[51.74%] pl-[24px] right-0 top-[calc(50%-0.01px)]" data-node-id="529:9770" data-name="Container">
                  <div className="content-stretch flex flex-col items-start mb-[-0.99px] relative shrink-0 w-full" data-node-id="529:9771" data-name="Heading 4">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="529:9772">
                      <p className="leading-[33.6px]">Semestre 2</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="529:9773" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="529:9774">
                      <p className="leading-[25.6px]">{`Administration Linux & Virtualisation.`}</p>
                    </div>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-[#321607] content-stretch flex items-center justify-center left-[636px] rounded-[12px] size-[40px] top-1/2" data-node-id="529:9775" data-name="Background">
                  <div className="[word-break:break-word] flex flex-col font-['Nimbus_Sans'] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:9776">
                    <p className="leading-[24px]">2</p>
                  </div>
                </div>
              </div>
              <div className="h-[66px] relative shrink-0 w-full" data-node-id="529:9777" data-name="Semester 3">
                <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-0 pr-[24px] right-[51.74%] top-[calc(50%-0.01px)]" data-node-id="529:9778" data-name="Container">
                  <div className="content-stretch flex flex-col items-end mb-[-0.99px] relative shrink-0 w-full" data-node-id="529:9779" data-name="Heading 4">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] text-right whitespace-nowrap" data-node-id="529:9780">
                      <p className="leading-[33.6px]">Semestre 3</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-end pb-[0.59px] relative shrink-0 w-full" data-node-id="529:9781" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] text-right whitespace-nowrap" data-node-id="529:9782">
                      <p className="leading-[25.6px]">{`Cloud, Kubernetes & Cybersécurité.`}</p>
                    </div>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[51.74%] pl-[24px] right-0 top-1/2" data-node-id="529:9783" data-name="Container">
                  <div className="bg-white border border-[rgba(50,22,7,0.05)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-start p-[17px] relative rounded-[2px] shrink-0 w-full" data-node-id="529:9784" data-name="List">
                    <div className="relative shrink-0 w-full" data-node-id="529:9785" data-name="Item">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                        <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="529:9786">
                          <p className="leading-[14px]">• Cloud Architect (AWS/Azure)</p>
                        </div>
                      </div>
                    </div>
                    <div className="relative shrink-0 w-full" data-node-id="529:9787" data-name="Item">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                        <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="529:9788">
                          <p className="leading-[14px]">{`• Ethical Hacking & Pentest`}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-[#321607] content-stretch flex items-center justify-center left-[636px] rounded-[12px] size-[40px] top-1/2" data-node-id="529:9789" data-name="Background">
                  <div className="[word-break:break-word] flex flex-col font-['Nimbus_Sans'] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:9790">
                    <p className="leading-[24px]">3</p>
                  </div>
                </div>
              </div>
              <div className="h-[66px] relative shrink-0 w-full" data-node-id="529:9791" data-name="Semester 4">
                <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-0 pr-[24px] right-[51.74%] top-1/2" data-node-id="529:9792" data-name="Container">
                  <div className="bg-white border border-[rgba(50,22,7,0.05)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-start p-[17px] relative rounded-[2px] shrink-0 w-full" data-node-id="529:9793" data-name="List">
                    <div className="relative shrink-0 w-full" data-node-id="529:9794" data-name="Item">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                        <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="529:9795">
                          <p className="leading-[14px]">{`• Projet de Fin d'Études`}</p>
                        </div>
                      </div>
                    </div>
                    <div className="relative shrink-0 w-full" data-node-id="529:9796" data-name="Item">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                        <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="529:9797">
                          <p className="leading-[14px]">• Stage Professionnel (6 mois)</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[51.74%] pl-[24px] right-0 top-[calc(50%-0.01px)]" data-node-id="529:9798" data-name="Container">
                  <div className="content-stretch flex flex-col items-start mb-[-0.99px] relative shrink-0 w-full" data-node-id="529:9799" data-name="Heading 4">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="529:9800">
                      <p className="leading-[33.6px]">Semestre 4</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="529:9801" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="529:9802">
                      <p className="leading-[25.6px]">{`Projet Professionnel & Stage.`}</p>
                    </div>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-[#c89a6b] content-stretch flex items-center justify-center left-[636px] rounded-[12px] size-[40px] top-1/2" data-node-id="529:9803" data-name="Background">
                  <div className="[word-break:break-word] flex flex-col font-['Nimbus_Sans'] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:9804">
                    <p className="leading-[24px]">4</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute h-[385px] left-0 max-w-[1280px] right-[160px] top-[calc(50%-2107.5px)]" data-node-id="529:9805" data-name="Container" />
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[64px] max-w-[672px] right-[calc(40%+128px)] top-[293px]" data-node-id="529:9806" data-name="Container">
        <div className="bg-[rgba(124,87,46,0.2)] border border-[rgba(124,87,46,0.3)] border-solid content-stretch flex items-start px-[13px] py-[5px] relative rounded-[12px] shrink-0" data-node-id="529:9807" data-name="Overlay+Border">
          <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#ffdcbc] text-[12px] tracking-[1.2px] uppercase w-[199.56px]" data-node-id="529:9808">
            <p className="leading-[12px]">EXPERTISE TECHNOLOGIQUE</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:9809" data-name="Heading 1">
          <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-bold justify-center leading-[0] relative shrink-0 text-[64px] text-shadow-[0px_2px_4px_rgba(0,0,0,0.3)] text-white tracking-[-1.28px] w-[770px] whitespace-pre-wrap" data-node-id="529:9810">
            <p className="leading-[80px] mb-0">{`Administration Systèmes, `}</p>
            <p className="leading-[80px] text-[#efbd8b]">{`Sécurité & Cloud`}</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[735px]" data-node-id="529:9811" data-name="Container">
          <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-[rgba(255,255,255,0.8)] w-full" data-node-id="529:9812">
            <p className="leading-[28.8px] mb-0">Une formation professionnalisante spécialisée dans les infrastructures</p>
            <p className="leading-[28.8px] mb-0">numériques, la cybersécurité et le cloud computing moderne au cœur du pôle</p>
            <p className="leading-[28.8px]">technologique de Diamniadio.</p>
          </div>
        </div>
        <div className="content-stretch flex gap-[16px] items-start pt-[48px] relative shrink-0 w-full" data-node-id="529:9813" data-name="Container">
          <div className="bg-[var(--color-3,#c89a6b)] content-stretch drop-shadow-[0px_0px_10px_rgba(200,154,107,0.15)] flex flex-col items-start px-[32px] py-[16px] relative rounded-[39px] self-stretch shrink-0" data-node-id="529:9814" data-name="Link">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#301406] text-[14px] tracking-[0.7px] whitespace-nowrap" data-node-id="529:9815">
              <p className="leading-[14px]">Découvrir le programme</p>
            </div>
          </div>
          <div className="backdrop-blur-[2px] border border-[rgba(255,255,255,0.3)] border-solid content-stretch flex flex-col items-start px-[33px] py-[17px] relative rounded-[40px] self-stretch shrink-0" data-node-id="529:9816" data-name="Link">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white tracking-[0.7px] whitespace-nowrap" data-node-id="529:9817">
              <p className="leading-[14px]">Postuler maintenant</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#4b2a1a] content-stretch flex flex-col items-start left-[-4px] overflow-clip pb-[64px] pt-[63px] px-[64px] right-[4px] top-[2900px]" data-node-id="529:9818" data-name="Technologies Section">
        <div className="content-stretch flex flex-col gap-[64.01px] items-start max-w-[1280px] relative shrink-0 w-full" data-node-id="529:9819" data-name="Container">
          <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="529:9820" data-name="Heading 2">
            <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[48px] text-center text-white whitespace-nowrap" data-node-id="529:9821">
              <p className="leading-[57.6px]">Stack Technologique</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-start justify-center relative shrink-0 w-full" data-node-id="529:9822" data-name="Container">
            <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="529:9823" data-name="Overlay+Border">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:9824">
                <p className="leading-[24px]">React.js</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="529:9825" data-name="Overlay+Border">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:9826">
                <p className="leading-[24px]">Tailwind CSS</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="529:9827" data-name="Overlay+Border">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:9828">
                <p className="leading-[24px]">Figma</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="529:9829" data-name="Overlay+Border">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:9830">
                <p className="leading-[24px]">Flutter</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="529:9831" data-name="Overlay+Border">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:9832">
                <p className="leading-[24px]">TypeScript</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="529:9833" data-name="Overlay+Border">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:9834">
                <p className="leading-[24px]">Next.js</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="529:9835" data-name="Overlay+Border">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:9836">
                <p className="leading-[24px]">Node.js</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="529:9837" data-name="Overlay+Border">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:9838">
                <p className="leading-[24px]">Three.js</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#f9f9f9] content-stretch flex flex-col items-start left-0 p-[64px] right-0 top-[4079px]" data-node-id="529:9839" data-name="Section - FAQ & Contact Form">
        <div className="gap-x-[64px] gap-y-[64px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_426px] relative shrink-0 w-full" data-node-id="529:9840" data-name="Container">
          <div className="col-1 content-stretch flex flex-col gap-[32.01px] items-start justify-self-stretch pb-[181.4px] relative row-1 self-start shrink-0" data-node-id="529:9841" data-name="Container">
            <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="529:9842" data-name="Heading 2">
              <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[48px] w-full" data-node-id="529:9843">
                <p className="leading-[57.6px]">Questions fréquentes</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="529:9844" data-name="Container">
              <div className="border-[rgba(50,22,7,0.1)] border-b border-solid content-stretch flex flex-col items-start pb-[17px] relative shrink-0 w-full" data-node-id="529:9845" data-name="Details">
                <div className="relative shrink-0 w-full" data-node-id="529:9846" data-name="Slot → Summary">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] whitespace-nowrap" data-node-id="529:9847">
                      <p className="leading-[24px]">{`Quels sont les prérequis pour intégrer l'APD ?`}</p>
                    </div>
                    <div className="h-[7.4px] relative shrink-0 w-[12px]" data-node-id="529:9848" data-name="Container">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer8} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-[rgba(50,22,7,0.1)] border-b border-solid content-stretch flex flex-col items-start pb-[17px] relative shrink-0 w-full" data-node-id="529:9850" data-name="Details">
                <div className="relative shrink-0 w-full" data-node-id="529:9851" data-name="Slot → Summary">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] whitespace-nowrap" data-node-id="529:9852">
                      <p className="leading-[24px]">La formation est-elle disponible en alternance ?</p>
                    </div>
                    <div className="h-[7.4px] relative shrink-0 w-[12px]" data-node-id="529:9853" data-name="Container">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer8} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-[rgba(50,22,7,0.1)] border-b border-solid content-stretch flex flex-col items-start pb-[17px] relative shrink-0 w-full" data-node-id="529:9855" data-name="Details">
                <div className="relative shrink-0 w-full" data-node-id="529:9856" data-name="Slot → Summary">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] whitespace-nowrap" data-node-id="529:9857">
                      <p className="leading-[24px]">Quels diplômes sont délivrés ?</p>
                    </div>
                    <div className="h-[7.4px] relative shrink-0 w-[12px]" data-node-id="529:9858" data-name="Container">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer8} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-2 h-[327px] justify-self-start relative row-1 self-start shrink-0 w-[491px]" data-node-id="529:9860" data-name="image 21">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage21} />
          </div>
        </div>
      </div>
      <MainFooterBody className="absolute bg-[#321607] h-[1155px] left-0 overflow-clip top-[4705px] w-[1440px]" />
      <TopNavBar className="absolute backdrop-blur-[6px] bg-white border-[rgba(213,195,188,0.3)] border-b border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col items-start left-0 pb-px top-0 w-[1440px]" />
    </div>
  );
}
