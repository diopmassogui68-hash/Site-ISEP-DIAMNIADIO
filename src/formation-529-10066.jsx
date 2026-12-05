import {sitePath} from './routes.js';
const imgRectangle1 = "./assets/8fa60a62-9dc5-4f04-8249-226af247825b.png";
const imgContainer = "./assets/5715e437-28db-4836-b5a0-4848797ebe39.svg";
const imgTikTok = "./assets/0db3b472-e5ea-4653-838a-c94bd29115f2.png";
const imgYouTube = "./assets/133c3f29-2e93-4c44-a49b-60d5cab81b97.png";
const imgFacebook = "./assets/d0b6e1bb-769f-49df-b2b1-47e298446f95.png";
const imgLinkedIn = "./assets/15b5e19c-2d59-452a-a5eb-17674f92dbae.png";
const imgContainer1 = "./assets/0b64adea-4582-4871-9281-74ffda48db22.svg";
const imgContainer2 = "./assets/838cb8c8-603c-453d-b464-ef21acb846d4.svg";
const imgContainer3 = "./assets/7d4cd764-9b5c-4607-ab62-906624bc0524.svg";
const imgContainer4 = "./assets/f0b82315-c534-4356-afd8-588a8bc81357.svg";
const imgImage21 = "./assets/0c3b9d9d-9fd0-4b31-9ef4-08172b168998.png";
const imgContainer5 = "./assets/1e0af556-c008-4a8c-821b-846467e371e7.svg";
const imgStudentWorkingOnCode = "./assets/f173925f-df16-43f7-9b9d-7d2a7c66723a.png";
const imgOverlayBlur = "./assets/5a35cf08-943b-4dac-a1c4-1c59201ac157.png";
const imgOverlayBlur1 = "./assets/adba5f22-929b-4251-a38f-f44751a7e5d1.png";
const imgInfrastructureDeServeurs = "./assets/1da3a988-8a5d-4252-aa9d-b78f9a8c0568.png";
const imgDatabaseAdministrator = "./assets/76f8cca3-331a-4531-9522-e12741bba18e.png";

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
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="261:441" data-name="Item">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="261:442">
                  <p className="leading-[24px]">ABD - Data Center</p>
                </div>
              </div>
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

function SectionFaqContactForm({ className }) {
  return (
    <div className={className || "bg-[#f9f9f9] content-stretch flex flex-col items-start p-[64px] relative w-[1440px]"} data-node-id="351:1354" data-name="Section - FAQ & Contact Form">
      <div className="gap-x-[64px] gap-y-[64px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_426px] relative shrink-0 w-full" data-node-id="337:57" data-name="Container">
        <div className="col-1 content-stretch flex flex-col gap-[32.01px] items-start justify-self-stretch pb-[181.4px] relative row-1 self-start shrink-0" data-node-id="337:58" data-name="Container">
          <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="337:59" data-name="Heading 2">
            <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[48px] w-full" data-node-id="337:60">
              <p className="leading-[57.6px]">Questions fréquentes</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="337:61" data-name="Container">
            <div className="border-[rgba(50,22,7,0.1)] border-b border-solid content-stretch flex flex-col items-start pb-[17px] relative shrink-0 w-full" data-node-id="337:62" data-name="Details">
              <div className="relative shrink-0 w-full" data-node-id="337:63" data-name="Slot → Summary">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] whitespace-nowrap" data-node-id="337:64">
                    <p className="leading-[24px]">{`Quels sont les prérequis pour intégrer l'APD ?`}</p>
                  </div>
                  <div className="h-[7.4px] relative shrink-0 w-[12px]" data-node-id="337:65" data-name="Container">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer5} />
                  </div>
                </div>
              </div>
            </div>
            <div className="border-[rgba(50,22,7,0.1)] border-b border-solid content-stretch flex flex-col items-start pb-[17px] relative shrink-0 w-full" data-node-id="337:67" data-name="Details">
              <div className="relative shrink-0 w-full" data-node-id="337:68" data-name="Slot → Summary">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] whitespace-nowrap" data-node-id="337:69">
                    <p className="leading-[24px]">La formation est-elle disponible en alternance ?</p>
                  </div>
                  <div className="h-[7.4px] relative shrink-0 w-[12px]" data-node-id="337:70" data-name="Container">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer5} />
                  </div>
                </div>
              </div>
            </div>
            <div className="border-[rgba(50,22,7,0.1)] border-b border-solid content-stretch flex flex-col items-start pb-[17px] relative shrink-0 w-full" data-node-id="337:72" data-name="Details">
              <div className="relative shrink-0 w-full" data-node-id="337:73" data-name="Slot → Summary">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] whitespace-nowrap" data-node-id="337:74">
                    <p className="leading-[24px]">Quels diplômes sont délivrés ?</p>
                  </div>
                  <div className="h-[7.4px] relative shrink-0 w-[12px]" data-node-id="337:75" data-name="Container">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer5} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-2 h-[327px] justify-self-start relative row-1 self-start shrink-0 w-[491px]" data-node-id="337:77" data-name="image 21">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage21} />
        </div>
      </div>
    </div>
  );
}

function SectionProjetsDebouches({ className }) {
  return (
    <div className={className || "bg-[#f9f9f9] content-stretch flex flex-col items-start p-[64px] relative w-[1440px]"} data-node-id="351:1353" data-name="Section - Projets & Débouchés">
      <div className="gap-x-[64px] gap-y-[64px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_567.97px] relative shrink-0 w-full" data-node-id="168:114" data-name="Container">
        <div className="col-1 content-stretch flex flex-col gap-[32px] items-start relative row-1 self-start shrink-0 w-[544px]" data-node-id="168:115" data-name="Container">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="168:116" data-name="Heading 2">
            <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[48px] w-full" data-node-id="168:117">
              <p className="leading-[57.6px] mb-0">Débouchés de</p>
              <p className="leading-[57.6px]">Carrière</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="168:118" data-name="Container">
            <div className="bg-white border-[#c89a6b] border-l-4 border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col items-start pl-[28px] pr-[24px] py-[24px] relative rounded-br-[8px] rounded-tr-[8px] shrink-0 w-full" data-node-id="168:119" data-name="Background+VerticalBorder+Shadow">
              <div className="relative shrink-0 w-full" data-node-id="168:120" data-name="Heading 4">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="168:121">
                    <p className="leading-[33.6px]">Développeur Back-End</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="168:122" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="168:123">
                    <p className="leading-[24px] mb-0">Concevoir les structures logicielles au cœur des applications</p>
                    <p className="leading-[24px]">métiers.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white border-[#321607] border-l-4 border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[0.01px] items-start pl-[28px] pr-[24px] py-[24px] relative rounded-br-[8px] rounded-tr-[8px] shrink-0 w-full" data-node-id="168:124" data-name="Background+VerticalBorder+Shadow">
              <div className="relative shrink-0 w-full" data-node-id="168:125" data-name="Heading 4">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="168:126">
                    <p className="leading-[33.6px]">Ingénieur Cloud</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="168:127" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="168:128">
                    <p className="leading-[24px] mb-0">Gérer et optimiser les infrastructures dématérialisées à grande</p>
                    <p className="leading-[24px]">échelle.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white border-[#83746e] border-l-4 border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col items-start pl-[28px] pr-[24px] py-[24px] relative rounded-br-[8px] rounded-tr-[8px] shrink-0 w-full" data-node-id="168:129" data-name="Background+VerticalBorder+Shadow">
              <div className="relative shrink-0 w-full" data-node-id="168:130" data-name="Heading 4">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="168:131">
                    <p className="leading-[33.6px]">Architecte API</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="168:132" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="168:133">
                    <p className="leading-[24px] mb-0">Standardiser les échanges de données entre services</p>
                    <p className="leading-[24px]">hétérogènes.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[rgba(255,255,255,0)] col-2 content-stretch flex flex-col items-start justify-center justify-self-stretch overflow-clip relative rounded-[16px] row-1 self-start shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] shrink-0" data-node-id="168:134" data-name="Overlay+Shadow">
          <div className="relative shrink-0 size-[544px]" data-node-id="202:25" data-name="Student working on code">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgStudentWorkingOnCode} />
            </div>
          </div>
          <div className="absolute bg-gradient-to-t content-stretch flex from-[rgba(50,22,7,0.9)] inset-[0_0_0.03px_0] items-end p-[32px] to-[rgba(50,22,7,0)]" data-node-id="168:136" data-name="Background">
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="168:137" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="168:138" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal italic justify-center leading-[0] relative shrink-0 text-[18px] text-white whitespace-nowrap" data-node-id="168:139">
                  <p className="leading-[28px] mb-0">{`"L'ISEP m'a donné les clés pour intégrer une Fintech`}</p>
                  <p className="leading-[28px] mb-0">{`dès ma sortie d'études grâce à la formation orientée`}</p>
                  <p className="leading-[28px]">{`micro-services."`}</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="168:140" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#c89a6b] text-[14px] tracking-[1.4px] uppercase whitespace-nowrap" data-node-id="168:141">
                  <p className="leading-[20px]">AMADOU SALL — ALUMNI 2023</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container({ className }) {
  return (
    <div className={className || "bg-[#f9f9f9] content-stretch flex flex-col gap-[45px] items-start max-w-[1280px] pb-[41px] pt-[33px] px-[64px] relative w-[1280px]"} data-node-id="351:1352" data-name="Container">
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="135:6016" data-name="Heading 2">
        <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[32px] whitespace-nowrap" data-node-id="135:6017">
          <p className="leading-[41.6px]">Parcours Académique</p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[64px] items-start relative shrink-0 w-full" data-node-id="135:6018" data-name="Container">
        <div className="-translate-x-1/2 absolute bg-[rgba(75,42,26,0.5)] bottom-[0.01px] left-[calc(50%+0.5px)] top-[-0.01px] w-px" data-node-id="135:6019" data-name="Vertical Divider" />
        <div className="h-[66px] relative shrink-0 w-full" data-node-id="135:6020" data-name="Semester 1">
          <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-0 pr-[24px] right-[51.74%] top-[calc(50%-0.01px)]" data-node-id="135:6021" data-name="Container">
            <div className="content-stretch flex flex-col items-end mb-[-0.99px] relative shrink-0 w-full" data-node-id="135:6022" data-name="Heading 4">
              <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] text-right whitespace-nowrap" data-node-id="135:6023">
                <p className="leading-[33.6px]">Semestre 1</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-end pb-[0.59px] relative shrink-0 w-full" data-node-id="135:6024" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] text-right whitespace-nowrap" data-node-id="135:6025">
                <p className="leading-[25.6px]">Fondamentaux des systèmes et réseaux informatiques.</p>
              </div>
            </div>
          </div>
          <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[51.74%] pl-[24px] right-0 top-1/2" data-node-id="135:6026" data-name="Container">
            <div className="bg-white border border-[rgba(50,22,7,0.23)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-start p-[17px] relative rounded-[8px] shrink-0 w-full" data-node-id="135:6027" data-name="List">
              <div className="relative shrink-0 w-full" data-node-id="135:6028" data-name="Item">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="135:6029">
                    <p className="leading-[14px]">• Architecture des ordinateurs</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="135:6030" data-name="Item">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="135:6031">
                    <p className="leading-[14px]">{`• Protocoles TCP/IP & Routage`}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="-translate-y-1/2 absolute bg-[#ba8e60] content-stretch flex items-center justify-center left-[556px] rounded-[12px] size-[40px] top-1/2" data-node-id="135:6032" data-name="Background">
            <div className="[word-break:break-word] flex flex-col font-['Nimbus_Sans'] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="135:6033">
              <p className="leading-[24px]">1</p>
            </div>
          </div>
        </div>
        <div className="h-[66px] relative shrink-0 w-full" data-node-id="135:6034" data-name="Semester 2">
          <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-0 pr-[24px] right-[51.74%] top-1/2" data-node-id="135:6035" data-name="Container">
            <div className="bg-white border border-[rgba(50,22,7,0.23)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-start p-[17px] relative rounded-[7px] shrink-0 w-full" data-node-id="135:6036" data-name="List">
              <div className="relative shrink-0 w-full" data-node-id="135:6037" data-name="Item">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="135:6038">
                    <p className="leading-[14px]">• Linux Advanced Admin</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="135:6039" data-name="Item">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="135:6040">
                    <p className="leading-[14px]">{`• VMware & Hyper-V Essentials`}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[51.74%] pl-[24px] right-0 top-[calc(50%-0.01px)]" data-node-id="135:6041" data-name="Container">
            <div className="content-stretch flex flex-col items-start mb-[-0.99px] relative shrink-0 w-full" data-node-id="135:6042" data-name="Heading 4">
              <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="135:6043">
                <p className="leading-[33.6px]">Semestre 2</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="135:6044" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="135:6045">
                <p className="leading-[25.6px]">{`Administration Linux & Virtualisation.`}</p>
              </div>
            </div>
          </div>
          <div className="-translate-y-1/2 absolute bg-[var(--color-2,#7c572e)] content-stretch flex items-center justify-center left-[556px] rounded-[12px] size-[40px] top-1/2" data-node-id="135:6046" data-name="Background">
            <div className="[word-break:break-word] flex flex-col font-['Nimbus_Sans'] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="135:6047">
              <p className="leading-[24px]">2</p>
            </div>
          </div>
        </div>
        <div className="h-[66px] relative shrink-0 w-full" data-node-id="135:6048" data-name="Semester 3">
          <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-0 pr-[24px] right-[51.74%] top-[calc(50%-0.01px)]" data-node-id="135:6049" data-name="Container">
            <div className="content-stretch flex flex-col items-end mb-[-0.99px] relative shrink-0 w-full" data-node-id="135:6050" data-name="Heading 4">
              <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] text-right whitespace-nowrap" data-node-id="135:6051">
                <p className="leading-[33.6px]">Semestre 3</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-end pb-[0.59px] relative shrink-0 w-full" data-node-id="135:6052" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] text-right whitespace-nowrap" data-node-id="135:6053">
                <p className="leading-[25.6px]">{`Cloud, Kubernetes & Cybersécurité.`}</p>
              </div>
            </div>
          </div>
          <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[51.74%] pl-[24px] right-0 top-1/2" data-node-id="135:6054" data-name="Container">
            <div className="bg-white border border-[rgba(50,22,7,0.23)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-start p-[17px] relative rounded-[8px] shrink-0 w-full" data-node-id="135:6055" data-name="List">
              <div className="relative shrink-0 w-full" data-node-id="135:6056" data-name="Item">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="135:6057">
                    <p className="leading-[14px]">• Cloud Architect (AWS/Azure)</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="135:6058" data-name="Item">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="135:6059">
                    <p className="leading-[14px]">{`• Ethical Hacking & Pentest`}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="-translate-y-1/2 absolute bg-[var(--maron-leger,#4b2a1a)] content-stretch flex items-center justify-center left-[556px] rounded-[12px] size-[40px] top-1/2" data-node-id="135:6060" data-name="Background">
            <div className="[word-break:break-word] flex flex-col font-['Nimbus_Sans'] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="135:6061">
              <p className="leading-[24px]">3</p>
            </div>
          </div>
        </div>
        <div className="h-[66px] relative shrink-0 w-full" data-node-id="135:6062" data-name="Semester 4">
          <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-0 pr-[24px] right-[51.74%] top-1/2" data-node-id="135:6063" data-name="Container">
            <div className="bg-white border border-[rgba(50,22,7,0.23)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-start p-[17px] relative rounded-[8px] shrink-0 w-full" data-node-id="135:6064" data-name="List">
              <div className="relative shrink-0 w-full" data-node-id="135:6065" data-name="Item">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="135:6066">
                    <p className="leading-[14px]">{`• Projet de Fin d'Études`}</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="135:6067" data-name="Item">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] w-full" data-node-id="135:6068">
                    <p className="leading-[14px]">• Stage Professionnel (6 mois)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[51.74%] pl-[24px] right-0 top-[calc(50%-0.01px)]" data-node-id="135:6069" data-name="Container">
            <div className="content-stretch flex flex-col items-start mb-[-0.99px] relative shrink-0 w-full" data-node-id="135:6070" data-name="Heading 4">
              <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="135:6071">
                <p className="leading-[33.6px]">Semestre 4</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="135:6072" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="135:6073">
                <p className="leading-[25.6px]">{`Projet Professionnel & Stage.`}</p>
              </div>
            </div>
          </div>
          <div className="-translate-y-1/2 absolute bg-[#321607] content-stretch flex items-center justify-center left-[556px] rounded-[12px] size-[40px] top-1/2" data-node-id="135:6074" data-name="Background">
            <div className="[word-break:break-word] flex flex-col font-['Nimbus_Sans'] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="135:6075">
              <p className="leading-[24px]">4</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function IsepDiamniadioAdministrationSystemesSecuriteCloudAssc() {
  return (
    <div className="bg-white relative size-full" data-node-id="529:10066" data-name="ISEP Diamniadio - Administration Systèmes, Sécurité & Cloud (ASSC)">
      <div className="absolute h-[413.985px] left-[64px] top-[914px] w-[1312.001px]" data-node-id="529:10067">
        <div className="absolute content-stretch flex flex-col gap-[31.1px] inset-[0_48.86%_0_0] items-start" data-node-id="I529:10067;135:5935" data-name="Container">
          <div className="content-stretch flex flex-col items-start pb-[0.9px] relative shrink-0 w-full" data-node-id="I529:10067;135:5936" data-name="Heading 2">
            <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[36px] w-full" data-node-id="I529:10067;135:5937">
              <p className="leading-[57.6px]">Architecture de Données Hautes Performances</p>
            </div>
          </div>
          <div className="bg-[#c89a6b] h-[4px] relative shrink-0 w-[130px]" data-node-id="I529:10067;135:5938" data-name="Background" />
          <div className="content-stretch flex flex-col items-start pb-[0.885px] relative shrink-0 w-full" data-node-id="I529:10067;135:5939" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-normal justify-center leading-[0] relative shrink-0 text-[#51443f] text-[18px] w-full" data-node-id="I529:10067;135:5940">
              <p className="leading-[28.8px]">{`La filière Administration des Bases de Données (ABD) de l'ISEP Amadou Traoré forme les experts chargés de concevoir et d'orchestrer des architectures de stockage robustes. Au lieu de se limiter au code web, notre cursus associe l'expertise en modélisation et optimisation des systèmes (SQL / NoSQL) à la maîtrise des environnements de données distribués et hautement résilients.`}</p>
            </div>
          </div>
          <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_112px] pt-[0.9px] relative shrink-0 w-full" data-node-id="I529:10067;135:5941" data-name="Container">
            <div className="bg-white border border-[#d5c3bc] border-solid col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch p-[25px] relative rounded-[8px] row-1 self-start shrink-0" data-node-id="I529:10067;135:5942" data-name="Background+Border">
              <div className="relative shrink-0 w-full" data-node-id="I529:10067;135:5943" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Manrope'] font-semibold justify-center leading-[0] relative shrink-0 text-[#c89a6b] text-[36px] w-full" data-node-id="I529:10067;135:5944">
                    <p className="leading-[40px]">95%</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="I529:10067;135:5945" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] uppercase w-full" data-node-id="I529:10067;135:5946">
                    <p className="leading-[14px]">{`TAUX D'INSERTION`}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white border border-[#d5c3bc] border-solid col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch p-[25px] relative rounded-[8px] row-1 self-start shrink-0" data-node-id="I529:10067;135:5947" data-name="Background+Border">
              <div className="relative shrink-0 w-full" data-node-id="I529:10067;135:5948" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Manrope'] font-semibold justify-center leading-[0] relative shrink-0 text-[#c89a6b] text-[36px] w-full" data-node-id="I529:10067;135:5949">
                    <p className="leading-[40px]">12+</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="I529:10067;135:5950" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] uppercase w-full" data-node-id="I529:10067;135:5951">
                    <p className="leading-[14px]">PROJETS RÉELS</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col inset-[13.04%_0_13.04%_56.53%] items-start" data-node-id="I529:10067;135:5952" data-name="Container">
          <div className="absolute inset-[-15.59px_-9.2px_-16.41px_-16.5px] rounded-[16px]" data-node-id="I529:10067;135:5953" data-name="Overlay+Blur">
            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[16px]">
              <img alt="" className="absolute max-w-none object-cover rounded-[16px] size-full" src={imgOverlayBlur} />
              <img alt="" className="absolute max-w-none object-cover rounded-[16px] size-full" src={imgOverlayBlur1} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[566.184px] left-[64px] top-[1405px] w-[1312px]" data-node-id="529:10068">
        <div className="absolute content-stretch flex flex-col inset-[0_0_89.65%_0] items-start pb-[0.59px]" data-node-id="I529:10068;135:5966" data-name="Heading 2">
          <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[36px] whitespace-nowrap" data-node-id="I529:10068;135:5967">
            <p className="leading-[57.6px]">Compétences Développées</p>
          </div>
        </div>
        <div className="absolute gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(12,minmax(0,1fr))] grid-rows-[__300px_155.59px] inset-[15.29%_0_0_0]" data-node-id="I529:10068;135:5968" data-name="Container">
          <div className="bg-white border-2 border-[rgba(213,195,188,0.5)] border-solid col-[1/span_8] content-stretch flex flex-col items-start justify-between justify-self-stretch p-[34px] relative rounded-[8px] row-1 self-stretch shrink-0" data-node-id="I529:10068;135:5969" data-name="Background+Border">
            <div className="relative shrink-0 w-full" data-node-id="I529:10068;135:5970" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8.01px] items-start relative size-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I529:10068;135:5971" data-name="Heading 4">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#7c572e] text-[24px] w-full" data-node-id="I529:10068;135:5972">
                    <p className="leading-[33.6px]">Administration SQL Avancée</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start max-w-[448px] relative shrink-0 w-[448px]" data-node-id="I529:10068;135:5973" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] whitespace-nowrap" data-node-id="I529:10068;135:5974">
                    <p className="leading-[24px] mb-0">Expertise complète sur les moteurs transactionnels,</p>
                    <p className="leading-[24px]">{`optimisation de requêtes et plans d'exécution.`}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="I529:10068;135:5975" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-start relative size-full">
                <div className="bg-[#eee] content-stretch flex flex-col items-start px-[12px] py-[4px] relative rounded-[22px] self-stretch shrink-0" data-node-id="I529:10068;135:5976" data-name="Background">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[12px] whitespace-nowrap" data-node-id="I529:10068;135:5977">
                    <p className="leading-[12px]">PL/SQL</p>
                  </div>
                </div>
                <div className="bg-[#eee] content-stretch flex flex-col items-start px-[12px] py-[4px] relative rounded-[17px] self-stretch shrink-0" data-node-id="I529:10068;135:5978" data-name="Background">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[12px] whitespace-nowrap" data-node-id="I529:10068;135:5979">
                    <p className="leading-[12px]">T-SQL</p>
                  </div>
                </div>
                <div className="bg-[#eee] content-stretch flex flex-col items-start px-[12px] py-[4px] relative rounded-[19px] self-stretch shrink-0" data-node-id="I529:10068;135:5980" data-name="Background">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[12px] whitespace-nowrap" data-node-id="I529:10068;135:5981">
                    <p className="leading-[12px]">Optimisation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--color-3,#c89a6b)] col-[9/span_4] content-stretch drop-shadow-[0px_0px_10px_rgba(200,154,107,0.15)] flex flex-col items-start justify-center justify-self-stretch pb-[85.2px] pt-[85.21px] px-[32px] relative rounded-[8px] row-1 self-stretch shrink-0" data-node-id="I529:10068;135:5982" data-name="Background+Shadow">
            <div className="content-stretch flex flex-col h-[48px] items-start pb-[16px] relative shrink-0 w-full" data-node-id="I529:10068;135:5983" data-name="Margin" />
            <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-node-id="I529:10068;135:5986" data-name="Heading 4:margin">
              <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="I529:10068;135:5987" data-name="Heading 4">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[24px] text-center text-white whitespace-nowrap" data-node-id="I529:10068;135:5988">
                  <p className="leading-[33.6px]">Cloud Database</p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="I529:10068;135:5989" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-center whitespace-nowrap" data-node-id="I529:10068;135:5990">
                <p className="leading-[24px]">Migration et gestion Hybrid-Cloud</p>
              </div>
            </div>
          </div>
          <div className="bg-white border-2 border-[rgba(213,195,188,0.5)] border-solid col-[1/span_4] content-stretch flex flex-col gap-[8.01px] items-start justify-self-stretch p-[34px] relative rounded-[8px] row-2 self-start shrink-0" data-node-id="I529:10068;135:5991" data-name="Background+Border">
            <div className="relative shrink-0 w-full" data-node-id="I529:10068;135:5992" data-name="Heading 4">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#7c572e] text-[24px] w-full" data-node-id="I529:10068;135:5993">
                  <p className="leading-[33.6px]">NoSQL</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="I529:10068;135:5994" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="I529:10068;135:5995">
                  <p className="leading-[24px] mb-0">Gestion des données non structurées</p>
                  <p className="leading-[24px]">et systèmes Big Data.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border-2 border-[rgba(213,195,188,0.5)] border-solid col-[5/span_8] content-stretch flex h-[155.59px] items-center justify-between justify-self-stretch overflow-clip p-[34px] relative rounded-[8px] row-2 shrink-0" data-node-id="I529:10068;135:5996" data-name="Background+Border">
            <div className="relative shrink-0" data-node-id="I529:10068;135:5997" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8.01px] items-start pr-[16px] relative size-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I529:10068;135:5998" data-name="Heading 4">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#7c572e] text-[24px] whitespace-nowrap" data-node-id="I529:10068;135:5999">
                    <p className="leading-[33.6px]">Supervision et Tuning des Serveurs de Données</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I529:10068;135:6000" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] whitespace-nowrap" data-node-id="I529:10068;135:6001">
                    <p className="leading-[24px] mb-0">{`Analyse proactive des goulets d'étranglement, optimisation du temps de réponse`}</p>
                    <p className="leading-[24px]">des requêtes et gestion sécurisée des sauvegardes (backup/recovery).</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#c89a6b] h-full relative rounded-[4px] shrink-0 w-[95px]" data-node-id="I529:10068;135:6002" data-name="Overlay">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center relative size-full">
                <div className="content-stretch flex flex-[1_0_0] items-end min-h-px p-[16px] relative w-[95px]" data-node-id="I529:10068;135:6003" data-name="Placeholder for visual data graph element">
                  <div className="bg-[#7c572e] h-[17.27px] relative rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[8px]" data-node-id="I529:10068;135:6004" data-name="Background" />
                  <div className="content-stretch flex flex-col h-[34.55px] items-start justify-center pl-[4px] relative shrink-0 w-[12px]" data-node-id="I529:10068;135:6005" data-name="Margin">
                    <div className="bg-[#7c572e] flex-[1_0_0] min-h-px relative rounded-tl-[2px] rounded-tr-[2px] w-[8px]" data-node-id="I529:10068;135:6006" data-name="Background" />
                  </div>
                  <div className="content-stretch flex flex-col h-[25.91px] items-start justify-center pl-[4px] relative shrink-0 w-[12px]" data-node-id="I529:10068;135:6007" data-name="Margin">
                    <div className="bg-[#7c572e] flex-[1_0_0] min-h-px relative rounded-tl-[2px] rounded-tr-[2px] w-[8px]" data-node-id="I529:10068;135:6008" data-name="Background" />
                  </div>
                  <div className="content-stretch flex flex-col h-[46.06px] items-start justify-center pl-[4px] relative shrink-0 w-[12px]" data-node-id="I529:10068;135:6009" data-name="Margin">
                    <div className="bg-[#7c572e] flex-[1_0_0] min-h-px relative rounded-tl-[2px] rounded-tr-[2px] w-[8px]" data-node-id="I529:10068;135:6010" data-name="Background" />
                  </div>
                  <div className="content-stretch flex flex-col h-[31.67px] items-start justify-center pl-[4px] relative shrink-0 w-[12px]" data-node-id="I529:10068;135:6011" data-name="Margin">
                    <div className="bg-[#7c572e] flex-[1_0_0] min-h-px relative rounded-tl-[2px] rounded-tr-[2px] w-[8px]" data-node-id="I529:10068;135:6012" data-name="Background" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex h-[756px] items-center justify-center left-0 overflow-clip right-0 top-[81px]" data-node-id="529:10069" data-name="Hero Section">
        <div className="absolute content-stretch flex flex-col inset-0 items-start justify-center" data-node-id="529:10070" data-name="Background">
          <div aria-hidden className="absolute inset-0 pointer-events-none">
            <div className="absolute bg-[#4b2a1a] inset-0" />
            <img alt="" className="absolute max-w-none object-cover size-full" src={imgOverlayBlur1} />
          </div>
          <div className="aspect-[4/3] relative rounded-[32px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] shrink-0 w-full" data-node-id="529:10071" data-name="Infrastructure de serveurs">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[32px] size-full" src={imgInfrastructureDeServeurs} />
          </div>
        </div>
        <div className="absolute bg-gradient-to-l from-[rgba(75,42,26,0)] inset-0 to-[rgba(0,0,0,0.78)]" data-node-id="529:10072" data-name="Gradient" />
      </div>
      <div className="absolute bg-[#4b2a1a] content-stretch flex flex-col items-start left-0 overflow-clip pb-[64px] pt-[63px] px-[64px] right-0 top-[2722px]" data-node-id="529:10073" data-name="Technologies Section">
        <div className="content-stretch flex flex-col gap-[64.01px] items-start max-w-[1280px] relative shrink-0 w-full" data-node-id="529:10074" data-name="Container">
          <div className="content-stretch flex flex-col items-start pb-[0.59px] relative shrink-0 w-full" data-node-id="529:10075" data-name="Heading 2">
            <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[40px] text-white whitespace-nowrap" data-node-id="529:10076">
              <p className="leading-[57.6px]">Stack Technologique</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-start justify-center relative shrink-0 w-full" data-node-id="529:10077" data-name="Container">
            <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="529:10078" data-name="Overlay+Border">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:10079">
                <p className="leading-[24px]">React.js</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="529:10080" data-name="Overlay+Border">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:10081">
                <p className="leading-[24px]">Tailwind CSS</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="529:10082" data-name="Overlay+Border">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:10083">
                <p className="leading-[24px]">Figma</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="529:10084" data-name="Overlay+Border">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:10085">
                <p className="leading-[24px]">Flutter</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="529:10086" data-name="Overlay+Border">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:10087">
                <p className="leading-[24px]">TypeScript</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="529:10088" data-name="Overlay+Border">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:10089">
                <p className="leading-[24px]">Next.js</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="529:10090" data-name="Overlay+Border">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:10091">
                <p className="leading-[24px]">Node.js</p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-center px-[33px] py-[9px] relative rounded-[12px] self-stretch shrink-0" data-node-id="529:10092" data-name="Overlay+Border">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="529:10093">
                <p className="leading-[24px]">Three.js</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[64px] max-w-[672px] top-[292.59px] w-[672px]" data-node-id="529:10094" data-name="Container">
        <div className="bg-[rgba(124,87,46,0.88)] border border-[rgba(255,220,188,0.53)] border-solid content-stretch flex items-start px-[13px] py-[5px] relative rounded-[12px] shrink-0" data-node-id="529:10095" data-name="Overlay+Border">
          <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#ffdcbc] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="529:10096">
            <p className="leading-[12px]">EXPERTISE TECHNOLOGIQUE</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:10097" data-name="Heading 1">
          <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-bold justify-center leading-[0] relative shrink-0 text-[64px] text-shadow-[0px_2px_4px_rgba(0,0,0,0.3)] text-white tracking-[-1.28px] w-full" data-node-id="529:10098">
            <p className="leading-[80px] mb-0">Administration des</p>
            <p className="leading-[80px] text-[#efbd8b]">Bases de Données - ABD</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:10099" data-name="Container">
          <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-[rgba(255,255,255,0.8)] w-full" data-node-id="529:10100">
            <p className="leading-[29.25px]">{`Garantissez la fiabilité, la confidentialité et la haute disponibilité de l'information stratégique au sein d'une institution d'excellence.`}</p>
          </div>
        </div>
        <div className="content-stretch flex items-start pt-[48px] relative shrink-0 w-full" data-node-id="529:10101" data-name="Container">
          <div className="bg-[#efbd8b] content-stretch drop-shadow-[0px_0px_10px_rgba(200,154,107,0.15)] flex flex-col items-start px-[32px] py-[16px] relative rounded-[39px] self-stretch shrink-0" data-node-id="529:10102" data-name="Link">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[14px] tracking-[0.7px] whitespace-nowrap" data-node-id="529:10103">
              <p className="leading-[14px]">Découvrir le programme</p>
            </div>
          </div>
        </div>
      </div>
      <Container className="absolute bg-[#f9f9f9] content-stretch flex flex-col gap-[45px] items-start left-[80px] max-w-[1280px] pb-[41px] pt-[33px] px-[64px] right-[80px] top-[2060px]" />
      <SectionProjetsDebouches className="absolute bg-[#f9f9f9] content-stretch flex flex-col items-start left-0 p-[64px] right-0 top-[3059px]" />
      <SectionFaqContactForm className="absolute bg-[#f9f9f9] content-stretch flex flex-col items-start left-0 p-[64px] right-0 top-[3825px]" />
      <MainFooterBody className="absolute bg-[#321607] h-[1155px] left-0 overflow-clip top-[4446px] w-[1440px]" />
      <TopNavBar className="absolute backdrop-blur-[6px] bg-white border-[rgba(213,195,188,0.3)] border-b border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col items-start left-0 pb-px top-0 w-[1440px]" />
      <div className="absolute left-[calc(80%-22px)] size-[70px] top-[1550px]" data-node-id="537:6843" data-name="Database Administrator">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgDatabaseAdministrator} />
      </div>
    </div>
  );
}
