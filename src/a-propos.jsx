import HistorySection from './HistorySection.jsx';
import {sitePath} from './routes.js';
const imgBackground = "./assets/4b73587c-83db-427b-a085-e494cbea4b5c.png";
const imgTikTok = "./assets/1cdcc455-7027-4006-bc85-d57514a0d871.png";
const imgYouTube = "./assets/3cdc192d-0062-4bfc-bdca-54d01a9e51b4.png";
const imgFacebook = "./assets/a0a47965-c808-4f99-8c21-88a5aac83d92.png";
const imgLinkedIn = "./assets/a9a1ade1-3cee-4a24-afc4-5608b63a9c1b.png";
const imgContainer = "./assets/363e2382-190e-4aae-915b-a8da12d8ffeb.svg";
const imgContainer1 = "./assets/54120418-3c01-438d-b276-891285f298d7.svg";
const imgContainer2 = "./assets/48583dfc-6694-44ad-a2e3-58ebcba398c6.svg";
const imgContainer3 = "./assets/73c1e954-dcc2-42ef-a5d0-3d25d9ff8792.svg";
const imgImage1 = "./assets/7f1e120c-6c09-4f84-9422-b46cd05a9c4e.png";
const imgOverlayBlur = "./assets/26dfb3bd-84d4-48ea-be70-98d136c1b3c2.png";
const imgImage9 = "./assets/25a3affc-424a-4878-9a06-5aade4afc14a.png";
const imgImage4 = "./assets/3c15d75b-255b-4947-b253-cb7ce264c24a.png";
const imgBack = "./assets/9a2fc9a7-82a4-458f-8b93-a1ad56b53176.png";
const imgDirecteurIsep = "./assets/8799d8f0-edee-42b2-ba1b-f2d790273901.png";
const imgImage24 = "./assets/e648bfc3-9a22-4360-9eea-ca985ad5654c.png";
const imgAb6AXuBXzcXyDfpsqoIdzF1BxsjoFcFXeMYrmX8WLjTiCTzogiUbLcCOtS7GcXOlrZtHgVggM4LNbIbb8IyBalyMrKjrql9IRe2BwyumRyvqPIsq6OOgIkk8HZgltIxiSGd1Rb709TL03W6ZIhmEfJx8Lgzs0YnMqra2NCcGn5GPwUuMFeJ499D3Y3Yax0WYk2O8MbkChhxyMpIQiqkNEa9LkWq361RcIbhI0PKjZ5VCi5RGp5DQfFk = "./assets/a0600c37-2bde-411e-836a-7c8f73a5ce99.png";
const imgImage46 = "./assets/86dabae3-d21c-4804-bda2-272d4b515876.png";
const imgImage36 = "./assets/f09519d0-eca8-4dd7-b954-cc96d821f0c9.png";
const imgAb6AXuBXzcXyDfpsqoIdzF1BxsjoFcFXeMYrmX8WLjTiCTzogiUbLcCOtS7GcXOlrZtHgVggM4LNbIbb8IyBalyMrKjrql9IRe2BwyumRyvqPIsq6OOgIkk8HZgltIxiSGd1Rb709TL03W6ZIhmEfJx8Lgzs0YnMqra2NCcGn5GPwUuMFeJ499D3Y3Yax0WYk2O8MbkChhxyMpIQiqkNEa9LkWq361RcIbhI0PKjZ5VCi5RGp5DQfFk1 = "./assets/60aa3aa2-5e3e-4e2e-be51-a8341dbda990.png";
const imgImage38 = "./assets/19492c2e-9482-4641-b9ef-151577ec28ba.png";
const imgImage45 = "./assets/bd60fa04-000c-46f9-8674-2d56c7e5f030.png";
const imgImage41 = "./assets/dab73f79-d757-4cb3-818e-32a3f6149ece.png";
const imgAdBb0UjWhzBbRk3VJpJbSa3O6XqmCHdw8KupPMxaPZcXvQzD6Hsouhi0JCq6CiFQsQlKb58ReL53MgBa2Kjlkl5TrbxvMoEdro3DsK7GPsSilAGnOrzHMavNdCmUhe7224Q05PGkYnN5X0O9Ny1GfkvgmZcu0HOlDbGpg1WrfXuvxqkhNf0Fwya4KwsIdDmLxDbMifGxQxXuKdLxXjYWpliy0Uvnodw78ESlRdQnio8C4PZnwhCy6TlLq = "./assets/65ce4f91-a72c-4fba-b877-2967ecfe6d40.png";
const imgAdBb0Uj2Txf6L0CZus2RJhOaRa4JhE5LPxfnrEzHo4S60LwiD7BTixIyWx0KreXpONgE851LilcCwTjzBpDXbAuweejmhawztAGhKh17LtduHowJXb0217LnDd11YuqAmopplXblnXalwjDe5941YARzjX30Rwoxy4Wbr31OxIiouPwrNpif7Q2PpaN52NkipmGaw6JRkjdg2CTtS7YqxC8OsWuWiHmxSk3PonIv2Ml7QDeUrS8Cw0FVv8 = "./assets/5cedf931-d864-4bdb-b951-089b3efe6391.png";
const imgEllipse2 = "./assets/bed65b63-32e4-45b7-8c14-7149d0e5aeaf.svg";
const imgEllipse1 = "./assets/4da89282-abd8-4a16-987d-9b2ef469965c.svg";
const imgLine1 = "./assets/743e9e7b-3d5f-4562-b724-0d23e41de2de.svg";
const imgContainer4 = "./assets/7bad2f3f-1b65-4e9b-9cf2-fc4b6f60c623.svg";
const imgContainer5 = "./assets/6a070a14-4480-4ffe-9395-433fb97c6be1.svg";
const imgContainer6 = "./assets/14ddf156-c240-4fc0-a075-24f7ca1807f3.svg";
const imgContainer7 = "./assets/e4ac759e-b0a7-4bbd-908c-c322123b1ed0.svg";
const imgContainer8 = "./assets/75316144-f367-4777-98f1-5a8498d5f51f.svg";
const imgContainer9 = "./assets/9d0f312c-76ea-4294-8ee7-9c6d4aacd6bd.svg";

function MainFooterBody({ className }) {
  return (
    <div className={className || "h-[1155px] relative w-[1440px]"} data-node-id="381:2271" data-name="Main Footer Body">
      <div className="absolute bg-[#321607] inset-0 overflow-clip" data-node-id="378:1861" data-name="Main Footer Body">
        <div className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid gap-x-[64px] gap-y-[64px] grid grid-cols-[repeat(12,minmax(0,1fr))] grid-rows-[_304px] left-0 pb-[65px] px-[64px] right-0 top-[64px]" data-node-id="I378:1861;261:373" data-name="Logo & Branding Section">
          <div className="col-[1/span_5] justify-self-stretch relative row-1 self-start shrink-0" data-node-id="I378:1861;261:374" data-name="Container">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start relative size-full">
              <div className="content-stretch flex gap-[21px] items-center px-[8px] relative shrink-0 w-[467px]" data-node-id="I378:1861;261:375" data-name="Container">
                <div className="content-stretch flex h-[72px] items-center justify-center p-[4px] relative rounded-[18px] shrink-0 w-[97px]" data-node-id="I378:1861;261:376" data-name="Background">
                  <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[18px]">
                    <div className="absolute bg-white inset-0 rounded-[18px]" />
                    <div className="absolute inset-0 overflow-hidden rounded-[18px]">
                      <img alt="" className="absolute h-[80.93%] left-0 max-w-none top-[9.53%] w-full" src={imgBackground} />
                    </div>
                  </div>
                  <div className="-translate-y-1/2 absolute bg-[rgba(255,255,255,0)] h-[64px] left-0 rounded-[8px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-1/2 w-[47.42px]" data-node-id="I378:1861;261:377" data-name="Overlay+Shadow" />
                </div>
                <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[380px]" data-node-id="I378:1861;261:379" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:380" data-name="Heading 3">
                    <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[40px] text-white tracking-[-2.4px] whitespace-nowrap" data-node-id="I378:1861;261:381">
                      <p className="leading-[39px] mb-0">ISEP AMADOU</p>
                      <p className="leading-[39px]">TRAORÉ</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:382" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#efbd8b] text-[14px] tracking-[0.7px] whitespace-nowrap" data-node-id="I378:1861;261:383">
                      <p className="leading-[14px]">Excellence • Innovation • Professionnalisation</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start max-w-[448px] pt-[16px] relative shrink-0 w-full" data-node-id="I378:1861;261:384" data-name="Margin">
                <div className="content-stretch flex flex-col items-start max-w-[448px] relative shrink-0 w-full" data-node-id="I378:1861;261:385" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.6)] w-full" data-node-id="I378:1861;261:386">
                    <p className="leading-[26px] mb-0">{`Institut Supérieur d'Enseignement Professionnel, une`}</p>
                    <p className="leading-[26px] mb-0">{`institution d'élite dédiée à l'ingénierie et aux technologies`}</p>
                    <p className="leading-[26px]">avancées, façonnant le paysage industriel africain.</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[26px] relative shrink-0 w-full" data-node-id="I378:1861;261:387" data-name="Margin">
                <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="I378:1861;261:388" data-name="Container">
                  <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.03)] border border-[rgba(200,154,107,0.1)] border-solid content-stretch flex items-center justify-center p-px relative rounded-[12px] shrink-0 size-[48px]" data-node-id="I378:1861;261:389" data-name="Link">
                    <div className="relative shrink-0 size-[20px]" data-node-id="I378:1861;529:7652" data-name="TikTok">
                      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgTikTok} />
                    </div>
                  </div>
                  <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.03)] border border-[rgba(200,154,107,0.1)] border-solid content-stretch flex items-center justify-center p-px relative rounded-[12px] shrink-0 size-[48px]" data-node-id="I378:1861;261:392" data-name="Link">
                    <div className="relative shrink-0 size-[20px]" data-node-id="I378:1861;529:7686" data-name="YouTube">
                      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgYouTube} />
                    </div>
                  </div>
                  <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.03)] border border-[rgba(200,154,107,0.1)] border-solid content-stretch flex items-center justify-center p-px relative rounded-[12px] shrink-0 size-[48px]" data-node-id="I378:1861;261:395" data-name="Link">
                    <div className="relative shrink-0 size-[20px]" data-node-id="I378:1861;529:7750" data-name="Facebook">
                      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgFacebook} />
                    </div>
                  </div>
                  <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.03)] border border-[rgba(200,154,107,0.1)] border-solid content-stretch flex items-center justify-center p-px relative rounded-[12px] shrink-0 size-[48px]" data-node-id="I378:1861;261:398" data-name="Link">
                    <div className="relative shrink-0 size-[20px]" data-node-id="I378:1861;529:7717" data-name="LinkedIn">
                      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgLinkedIn} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-[6/span_7] justify-self-stretch relative row-1 self-start shrink-0" data-node-id="I378:1861;261:401" data-name="Newsletter Section">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center pb-[59.8px] pt-[59.82px] relative size-full">
              <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.03)] border border-[rgba(200,154,107,0.1)] border-solid content-stretch flex gap-[31.99px] items-center p-[33px] relative rounded-[8px] shrink-0 w-full" data-node-id="I378:1861;261:402" data-name="Overlay+Border+OverlayBlur">
                <div className="flex-[1_0_0] min-w-px relative" data-node-id="I378:1861;261:403" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[7.095px] items-start relative size-full">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:404" data-name="Heading 4">
                      <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[24px] text-white w-full" data-node-id="I378:1861;261:405">
                        <p className="leading-[33.6px]">Restez informé</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pb-[0.685px] relative shrink-0 w-full" data-node-id="I378:1861;261:406" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.6)] w-full" data-node-id="I378:1861;261:407">
                        <p className="leading-[25.6px] mb-0">Inscrivez-vous pour recevoir</p>
                        <p className="leading-[25.6px] mb-0">les dernières actualités et</p>
                        <p className="leading-[25.6px]">opportunités.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0" data-node-id="I378:1861;261:408" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
                    <div className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex flex-col items-start overflow-clip px-[33px] py-[19px] relative rounded-[12px] shrink-0 w-[320px]" data-node-id="I378:1861;261:409" data-name="Input">
                      <div className="relative shrink-0 w-full" data-node-id="I378:1861;261:410" data-name="Container">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
                          <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.4)] w-full" data-node-id="I378:1861;261:411">
                            <p className="leading-[normal]">votre@email.com</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-[#7c572e] content-stretch flex flex-col items-center justify-center px-[24px] py-[8px] right-[7.99px] rounded-[12px] top-[15px]" data-node-id="I378:1861;261:412" data-name="Button">
                      <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="I378:1861;261:413">
                        <p className="leading-[12px]">REJOINDRE</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute border-[rgba(255,255,255,0.05)] border-b border-solid gap-x-[64px] gap-y-[64px] grid grid-cols-[repeat(5,minmax(0,1fr))] grid-rows-[_220px] left-0 pb-[65px] px-[64px] right-0 top-[497px]" data-node-id="I378:1861;261:414" data-name="Navigation Columns">
          <div className="col-1 justify-self-stretch relative row-1 self-start shrink-0" data-node-id="I378:1861;261:415" data-name="Container">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start pb-[8px] relative size-full">
              <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-node-id="I378:1861;261:416" data-name="Heading 5:margin">
                <div className="border-[rgba(124,87,46,0.2)] border-b border-solid content-stretch flex flex-col items-start pb-[9px] relative shrink-0 w-full" data-node-id="I378:1861;261:417" data-name="Heading 5">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#efbd8b] text-[18px] tracking-[1.8px] uppercase whitespace-nowrap" data-node-id="I378:1861;261:418">
                    <p className="leading-[27px]">INSTITUTION</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I378:1861;261:419" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:420" data-name="Item">
                  <button className="[word-break:break-word] cursor-pointer flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="I378:1861;261:421">
                    <p className="leading-[24px]">Accueil</p>
                  </button>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:422" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="I378:1861;261:423">
                    <p className="leading-[24px]">Formations</p>
                  </div>
                </div>
                <a href={sitePath("./actualites/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:424" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="I378:1861;261:425">
                    <p className="leading-[24px]">Actualités</p>
                  </div>
                </a>
                <a href={sitePath("./a-propos/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:426" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="I378:1861;261:427">
                    <p className="leading-[24px]">A propos</p>
                  </div>
                </a>
                <a href={sitePath("./contact/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:428" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="I378:1861;261:429">
                    <p className="leading-[24px]">Contact</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
          <div className="col-2 justify-self-stretch relative row-1 self-start shrink-0" data-node-id="I378:1861;261:430" data-name="Container">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start pb-[8px] relative size-full">
              <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-node-id="I378:1861;261:431" data-name="Heading 5:margin">
                <div className="border-[rgba(124,87,46,0.2)] border-b border-solid content-stretch flex flex-col items-start pb-[9px] relative shrink-0 w-full" data-node-id="I378:1861;261:432" data-name="Heading 5">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#efbd8b] text-[18px] tracking-[1.8px] uppercase whitespace-nowrap" data-node-id="I378:1861;261:433">
                    <p className="leading-[27px]">PÔLE TIC</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I378:1861;261:434" data-name="List">
                <a href={sitePath("./formations/apd/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:435" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="I378:1861;261:436">
                    <p className="leading-[24px]">APD - Digital</p>
                  </div>
                </a>
                <a href={sitePath("./formations/dfe/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:437" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="I378:1861;261:438">
                    <p className="leading-[24px]">DFE - DevFront</p>
                  </div>
                </a>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:439" data-name="Item">
                  <a href={sitePath("./formations/dbe/")} className="[word-break:break-word] cursor-pointer flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="I378:1861;261:440">
                    <p className="leading-[24px]">DBE - DevBack</p>
                  </a>
                </div>
                <a href={sitePath("./formations/abd/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:441" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="I378:1861;261:442">
                    <p className="leading-[24px]">ABD - Data Center</p>
                  </div>
                </a>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:443" data-name="Item">
                  <a href={sitePath("./formations/rsiot/")} className="[word-break:break-word] cursor-pointer flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="I378:1861;261:444">
                    <p className="leading-[24px]">RSIOT - Réseaux</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-3 justify-self-stretch relative row-1 self-start shrink-0" data-node-id="I378:1861;261:445" data-name="Container">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start pb-[40px] relative size-full">
              <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-node-id="I378:1861;261:446" data-name="Heading 5:margin">
                <div className="border-[rgba(124,87,46,0.2)] border-b border-solid content-stretch flex flex-col items-start pb-[9px] relative shrink-0 w-full" data-node-id="I378:1861;261:447" data-name="Heading 5">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#efbd8b] text-[18px] tracking-[1.8px] uppercase whitespace-nowrap" data-node-id="I378:1861;261:448">
                    <p className="leading-[27px]">PÔLE AUTO</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch cursor-pointer flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I378:1861;261:449" data-name="List">
                <a href={sitePath("./formations/ema/")} className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:450" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="I378:1861;261:451">
                    <p className="leading-[24px]">EMA - Maintenance</p>
                  </div>
                </a>
                <a href={sitePath("./formations/eea/")} className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:452" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="I378:1861;261:453">
                    <p className="leading-[24px]">EEA - Électronique</p>
                  </div>
                </a>
                <a href={sitePath("./formations/cpa/")} className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:454" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="I378:1861;261:455">
                    <p className="leading-[24px]">CPA - Carrosserie</p>
                  </div>
                </a>
                <a href={sitePath("./formations/fca/")} className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:456" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="I378:1861;261:457">
                    <p className="leading-[24px]">FCA - Climatisation Auto</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
          <div className="col-4 justify-self-stretch relative row-1 self-start shrink-0" data-node-id="I378:1861;261:458" data-name="Container">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start pb-[8px] relative size-full">
              <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-node-id="I378:1861;261:459" data-name="Heading 5:margin">
                <div className="border-[rgba(124,87,46,0.2)] border-b border-solid content-stretch flex flex-col items-start pb-[9px] relative shrink-0 w-full" data-node-id="I378:1861;261:460" data-name="Heading 5">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#efbd8b] text-[18px] tracking-[1.8px] uppercase whitespace-nowrap" data-node-id="I378:1861;261:461">
                    <p className="leading-[27px]">ADMISSIONS</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I378:1861;261:462" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:463" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="I378:1861;261:464">
                    <p className="leading-[24px]">Scolarité</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:467" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="I378:1861;261:468">
                    <p className="leading-[24px]">FAQ</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:469" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="I378:1861;261:470">
                    <p className="leading-[24px]">Bourses</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:471" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="I378:1861;261:472">
                    <p className="leading-[24px]">​</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-5 justify-self-stretch relative row-1 self-start shrink-0" data-node-id="I378:1861;340:367" data-name="Container">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start pb-[8px] relative size-full">
              <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-node-id="I378:1861;340:368" data-name="Heading 5:margin">
                <div className="border-[rgba(124,87,46,0.2)] border-b border-solid content-stretch flex flex-col items-start pb-[9px] relative shrink-0 w-full" data-node-id="I378:1861;340:369" data-name="Heading 5">
                  <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#efbd8b] text-[18px] tracking-[1.8px] uppercase whitespace-nowrap" data-node-id="I378:1861;340:370">
                    <p className="leading-[27px]">RESEAU ISEP - RISEP</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I378:1861;340:371" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;340:372" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="I378:1861;340:373">
                    <p className="leading-[24px] whitespace-pre-wrap">{`ISEP -  THIES`}</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;340:374" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="I378:1861;340:375">
                    <p className="leading-[24px] whitespace-pre-wrap">{`ISEP -  MBACKE`}</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;340:376" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="I378:1861;340:377">
                    <p className="leading-[24px] whitespace-pre-wrap">{`ISEP -  RICHARD-TOLL`}</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;340:378" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="I378:1861;340:379">
                    <p className="leading-[24px] whitespace-pre-wrap">{`ISEP -  BIGNONA`}</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;340:380" data-name="Item">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="I378:1861;340:381">
                    <p className="leading-[24px] whitespace-pre-wrap">{`ISEP -  MATAM`}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[_65px] left-0 p-[64px] right-0 top-[782px]" data-node-id="I378:1861;261:484" data-name="Contact & Location Footer">
          <div className="col-1 content-stretch flex gap-[16px] h-[65px] items-start justify-self-stretch relative row-1 shrink-0" data-node-id="I378:1861;261:485" data-name="Container">
            <div className="bg-[rgba(124,87,46,0.1)] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[40px]" data-node-id="I378:1861;261:486" data-name="Overlay">
              <div className="relative shrink-0 size-[18px]" data-node-id="I378:1861;261:487" data-name="Container">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer} />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-node-id="I378:1861;261:489" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:490" data-name="Heading 6">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="I378:1861;261:491">
                  <p className="leading-[21px]">Siège Social</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:492" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] whitespace-nowrap" data-node-id="I378:1861;261:493">
                  <p className="leading-[20px] mb-0">Cité du Savoir, Diamniadio,</p>
                  <p className="leading-[20px]">Dakar, Sénégal</p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-2 content-stretch flex gap-[16px] h-[65px] items-start justify-self-stretch relative row-1 shrink-0" data-node-id="I378:1861;261:494" data-name="Container">
            <div className="bg-[rgba(124,87,46,0.1)] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[40px]" data-node-id="I378:1861;261:495" data-name="Overlay">
              <div className="relative shrink-0 size-[18px]" data-node-id="I378:1861;261:496" data-name="Container">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer1} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I378:1861;261:498" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:499" data-name="Heading 6">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="I378:1861;261:500">
                  <p className="leading-[21px]">Téléphone</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0 w-full" data-node-id="I378:1861;261:501" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] whitespace-nowrap" data-node-id="I378:1861;261:502">
                  <p className="leading-[20px]">+221 33 800 00 00</p>
                </div>
              </div>
              <div className="h-[20px] relative shrink-0 w-full" data-node-id="I378:1861;261:503" data-name="Container" />
            </div>
          </div>
          <div className="col-3 content-stretch flex gap-[16px] h-[65px] items-start justify-self-stretch relative row-1 shrink-0" data-node-id="I378:1861;261:505" data-name="Container">
            <div className="bg-[rgba(124,87,46,0.1)] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[40px]" data-node-id="I378:1861;261:506" data-name="Overlay">
              <div className="h-[16px] relative shrink-0 w-[20px]" data-node-id="I378:1861;261:507" data-name="Container">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer2} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I378:1861;261:509" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:510" data-name="Heading 6">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="I378:1861;261:511">
                  <p className="leading-[21px]">Email Support</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0 w-full" data-node-id="I378:1861;261:512" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] whitespace-nowrap" data-node-id="I378:1861;261:513">
                  <p className="leading-[20px]">contact@isep-amadoutraore.sn</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:514" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] whitespace-nowrap" data-node-id="I378:1861;261:515">
                  <p className="leading-[20px]">admission@isep-at.sn</p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-4 content-stretch flex gap-[16px] h-[65px] items-start justify-self-stretch relative row-1 shrink-0" data-node-id="I378:1861;261:516" data-name="Container">
            <div className="bg-[rgba(124,87,46,0.1)] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[40px]" data-node-id="I378:1861;261:517" data-name="Overlay">
              <div className="relative shrink-0 size-[20px]" data-node-id="I378:1861;261:518" data-name="Container">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer3} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I378:1861;261:520" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:521" data-name="Heading 6">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="I378:1861;261:522">
                  <p className="leading-[21px]">Horaires</p>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter'] font-normal items-start leading-[0] not-italic pt-[4px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] w-full whitespace-nowrap" data-node-id="I378:1861;261:523" data-name="Container">
                <div className="flex flex-col justify-center relative shrink-0" data-node-id="I378:1861;261:524">
                  <p className="leading-[20px]">Accueil : 24h/7j</p>
                </div>
                <div className="flex flex-col justify-center relative shrink-0" data-node-id="I378:1861;344:1264">
                  <p className="leading-[20px]">Administration : 24h/7j</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I378:1861;261:525" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] whitespace-nowrap" data-node-id="I378:1861;261:526">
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
        <div className="absolute border-[rgba(255,255,255,0.05)] border-solid border-t content-stretch flex flex-col items-start left-0 pb-[32px] pt-[33px] right-0 top-[1039px]" data-node-id="I378:1861;261:527" data-name="Cinematic Bottom Bar">
          <div className="max-w-[1280px] relative shrink-0 w-full" data-node-id="I378:1861;261:528" data-name="Container">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between max-w-[inherit] px-[64px] relative size-full">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I378:1861;261:529" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.4)] tracking-[0.6px] whitespace-nowrap" data-node-id="I378:1861;261:530">
                  <p className="leading-[16px]">© 2026 ISEP AMADOU TRAORÉ. TOUS DROITS RSERVES.</p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-node-id="I378:1861;261:531" data-name="Margin">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-[rgba(255,255,255,0.2)] uppercase whitespace-nowrap" data-node-id="I378:1861;261:532">
                    <p className="leading-[15px]">{`Excellence & innovation. Designed And powered by code-X `}</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[32px] items-start relative shrink-0" data-node-id="I378:1861;261:533" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-node-id="I378:1861;261:534" data-name="Link">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.4)] tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="I378:1861;261:535">
                    <p className="leading-[16px]">MENTIONS LÉGAL</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-node-id="I378:1861;261:536" data-name="Link">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.4)] tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="I378:1861;261:537">
                    <p className="leading-[16px]">PLAN DU SITE</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-node-id="I378:1861;261:538" data-name="Link">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.4)] tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="I378:1861;261:539">
                    <p className="leading-[16px]">POLITIQUE DE CONFIDENTIALITÉ</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-gradient-to-r from-[rgba(124,87,46,0)] h-px left-[33.33%] right-[33.33%] shadow-[0px_0px_15px_0px_rgba(200,154,107,0.5)] to-[rgba(124,87,46,0)] top-0 via-1/2 via-[rgba(124,87,46,0.5)]" data-node-id="I378:1861;261:540" data-name="Subtle luminous separator" />
        </div>
      </div>
    </div>
  );
}

function Button({ className }) {
  return (
    <div className={className || "bg-[#4b2c20] content-stretch flex flex-col h-[45.6px] items-center justify-center px-[32px] py-[12px] relative rounded-[30px] w-[139.65px]"} data-node-id="33:668" data-name="Button">
      <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-medium justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="30:660">
        <p className="leading-[24px]">Candidater</p>
      </div>
    </div>
  );
}

export default function AProposSo() {
  return (
    <div className="bg-white relative size-full" data-node-id="495:7312" data-name="A PROPOS SO">
      <div className="absolute h-[691px] left-[-1px] top-[41px] w-[1442.871px]" data-node-id="495:7313" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
      <div className="absolute bg-gradient-to-r from-[1.354%] from-[rgba(50,22,7,0.85)] h-[567px] left-0 to-[rgba(50,22,7,0.4)] top-[73px] w-[1440px]" data-node-id="495:7314" data-name="SECTION">
        <div className="absolute h-[277.391px] left-[120px] top-[120px] w-[1200px]" data-node-id="495:7315" data-name="DIV">
          <p className="[word-break:break-word] absolute font-['Segoe_UI'] h-[76px] leading-[76px] left-[20px] not-italic text-[48px] text-white top-[42px] w-[1160px]" data-node-id="495:7317">{`À Propos de l'ISEP`}</p>
          <p className="[word-break:break-word] absolute font-['Segoe_UI'] leading-[32px] left-[20px] not-italic text-[20px] text-white top-[133.8px] w-[600px]" data-node-id="495:7318">{`L'excellence professionnelle pour l'avenir technologique du Sénégal.`}</p>
          <a href={sitePath("./formations/")} className="hero-pill hero-pill-primary" data-node-id="495:7319">Découvrir nos filières</a>
          <a href={sitePath("./partenariat/")} className="hero-pill hero-pill-secondary" data-node-id="495:7321">Devenir partenaire</a>
        </div>
      </div>
      <HistorySection/>
      <div className="absolute drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25)] h-[674px] left-0 top-[1051px] w-[1440px]" data-node-id="495:7348" data-name="SECTION">
        <div className="absolute h-[508px] left-[92px] top-[68px] w-[1219px]" data-node-id="495:7349">
          <div className="absolute gap-x-[178px] gap-y-[47px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_500px] left-[-18px] top-0 w-[1237px]" data-node-id="495:7350" data-name="Section - Mot du Directeur">
            <div className="col-2 drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25),0px_4px_2px_rgba(0,0,0,0.25)] h-[500px] justify-self-start relative row-1 self-center shrink-0 w-[584px]" data-node-id="495:7351" data-name="Container">
              <div className="absolute h-[500px] left-0 overflow-clip rounded-[12px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] top-0 w-[584px]" data-node-id="495:7352" data-name="Directeur ISEP">
                <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
                  <img alt="" className="absolute h-[116.8%] left-0 max-w-none top-[-8.4%] w-full" src={imgDirecteurIsep} />
                </div>
                <div className="absolute h-[719px] left-[-180px] top-[-94px] w-[976px]" data-node-id="495:7353" data-name="image 24">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage24} />
                </div>
              </div>
            </div>
            <div className="col-1 h-[564px] justify-self-start relative row-1 self-center shrink-0 w-[604px]" data-node-id="495:7354" data-name="Container">
              <div className="absolute border-[#7c572e] border-l-4 border-solid h-[42px] left-0 top-0 w-[604px]" data-node-id="495:7355" data-name="Heading 3">
                <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Plus_Jakarta_Sans'] font-bold justify-center leading-[0] left-[24px] text-[#321607] text-[40px] top-[21px] whitespace-nowrap" data-node-id="495:7356">
                  <p className="leading-[42px]">Mot du directeur</p>
                </div>
              </div>
              <div className="absolute h-[359px] left-0 top-[63px] w-[604px]" data-node-id="495:7357" data-name="VerticalBorder">
                <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Public_Sans'] font-semibold italic justify-center leading-[0] left-0 text-[#51443f] text-[16px] top-[179.5px] w-[604px]" data-node-id="495:7358">
                  <p className="leading-[25.6px] mb-0">{`"Bienvenue à l’ISEP Amadou Trawré de Diamniadio.`}</p>
                  <p className="leading-[25.6px] mb-0">Notre mission dépasse largement la simple transmission de connaissances théoriques. Nous avons pour ambition de former des professionnels compétents, des praticiens agiles et des innovateurs capables de répondre efficacement aux exigences d’un monde en constante évolution.</p>
                  <p className="leading-[25.6px] mb-0">À travers une pédagogie centrée sur la pratique, l’expérimentation et l’immersion professionnelle, nous préparons nos étudiants à intégrer rapidement le marché du travail tout en développant leur esprit d’initiative, leur créativité et leur sens des responsabilités.</p>
                  <p className="leading-[25.6px] mb-0">L’ISEP-AT Diamniadio se veut un espace d’excellence, d’innovation et d’ouverture, où chaque apprenant bénéficie d’un accompagnement favorisant son épanouissement académique et professionnel.</p>
                  <p className="leading-[25.6px]">{`Ensemble, nous construisons une jeunesse qualifiée, ambitieuse et prête à contribuer activement au développement du Sénégal de demain."`}</p>
                </div>
              </div>
              <div className="absolute h-[34px] left-0 top-[443px] w-[604px]" data-node-id="495:7359" data-name="Container">
                <div className="absolute h-[17px] left-0 top-0 w-[604px]" data-node-id="495:7360" data-name="Container">
                  <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Public_Sans'] font-semibold justify-center leading-[0] left-0 text-[#321607] text-[16px] top-[8.5px] tracking-[0.7px] whitespace-nowrap" data-node-id="495:7361">
                    <p className="leading-[16.8px]">Dr. Mouhamadou Moustapha Sarr</p>
                  </div>
                </div>
                <div className="absolute h-[17px] left-0 top-[17px] w-[604px]" data-node-id="495:7362" data-name="Container">
                  <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Public_Sans'] font-normal justify-center leading-[0] left-0 text-[#51443f] text-[13px] top-[8.5px] whitespace-nowrap" data-node-id="495:7363">
                    <p className="leading-[16.8px]">Directeur Général, ISEP Amadou Trawaré depuis Fevrier 2026</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#321607] drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25),0px_4px_2px_rgba(0,0,0,0.25)] h-[452px] left-0 top-[5394px] w-[1441px]" data-node-id="495:7377" data-name="SECTION">
        <div className="[word-break:break-word] absolute font-['Segoe_UI'] h-[292px] left-[69px] not-italic top-[80px] w-[1255px]" data-node-id="495:7378" data-name="DIV">
          <p className="absolute h-[51px] leading-[51px] left-[20px] text-[40px] text-white top-0 w-[1160px]" data-node-id="495:7379">
            Quelques chiffres-clés
          </p>
          <div className="-translate-x-1/2 absolute h-[201px] left-[calc(50%+0.5px)] text-center top-[91px] w-[1160px]" data-node-id="495:7380" data-name="DIV">
            <div className="absolute bg-white border border-[#eaeaea] border-solid drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25),0px_5px_7.5px_rgba(0,0,0,0.02)] h-[200.375px] left-0 rounded-[12px] top-0 w-[216px]" data-node-id="495:7381" data-name="DIV">
              <p className="-translate-x-1/2 absolute h-[57px] leading-[57px] left-1/2 text-[#333] text-[36px] top-[calc(50%-28.94px)] w-[174px]" data-node-id="495:7382">
                2
              </p>
              <p className="-translate-x-1/2 absolute h-[22px] leading-[22px] left-[107px] text-[#777] text-[20px] top-[137.98px] w-[174px]" data-node-id="495:7383">
                Départements
              </p>
            </div>
            <div className="absolute bg-white border border-[#eaeaea] border-solid drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25),0px_5px_7.5px_rgba(0,0,0,0.02)] h-[200.375px] left-[236px] rounded-[12px] top-0 w-[216px]" data-node-id="495:7384" data-name="DIV">
              <p className="-translate-x-1/2 absolute h-[57px] leading-[57px] left-[107px] text-[#333] text-[36px] top-[calc(50%-28.94px)] w-[174px]" data-node-id="495:7385">
                10
              </p>
              <p className="-translate-x-1/2 absolute h-[22px] leading-[22px] left-[107px] text-[#777] text-[20px] top-[134.98px] w-[174px]" data-node-id="495:7386">
                Filières
              </p>
            </div>
            <div className="absolute bg-white border border-[#eaeaea] border-solid drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25),0px_5px_7.5px_rgba(0,0,0,0.02)] h-[200.375px] left-[472px] rounded-[12px] top-0 w-[216px]" data-node-id="495:7387" data-name="DIV">
              <p className="-translate-x-1/2 absolute h-[57px] leading-[57px] left-[107px] text-[#333] text-[36px] top-[calc(50%-28.94px)] w-[174px]" data-node-id="495:7388">
                1509
              </p>
              <p className="-translate-x-1/2 absolute h-[22px] leading-[22px] left-[107px] text-[#777] text-[20px] top-[135.98px] w-[174px]" data-node-id="495:7389">
                Apprenants
              </p>
            </div>
            <div className="absolute bg-white border border-[#eaeaea] border-solid drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25),0px_5px_7.5px_rgba(0,0,0,0.02)] h-[200.375px] left-[708px] rounded-[12px] top-0 w-[216px]" data-node-id="495:7390" data-name="DIV">
              <p className="-translate-x-1/2 absolute h-[57px] leading-[57px] left-[107px] text-[#333] text-[36px] top-[calc(50%-28.94px)] w-[174px]" data-node-id="495:7391">
                7
              </p>
              <p className="-translate-x-1/2 absolute h-[22px] leading-[22px] left-[107px] text-[#777] text-[20px] top-[132.98px] w-[174px]" data-node-id="495:7392">
                Promotions
              </p>
            </div>
            <div className="absolute bg-white border border-[#eaeaea] border-solid drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25),0px_5px_7.5px_rgba(0,0,0,0.02)] h-[200.375px] left-[944px] rounded-[12px] top-0 w-[216px]" data-node-id="495:7393" data-name="DIV">
              <p className="-translate-x-1/2 absolute h-[57px] leading-[57px] left-[107px] text-[#333] text-[36px] top-[calc(50%-28.94px)] w-[174px]" data-node-id="495:7394">
                +10
              </p>
              <p className="-translate-x-1/2 absolute h-[22px] leading-[22px] left-[107px] text-[#777] text-[20px] top-[134.98px] w-[174px]" data-node-id="495:7395">
                Partenaires
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute backdrop-blur-[6px] bg-white border-[rgba(213,195,188,0.3)] border-b border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col items-start left-[-1px] pb-px top-0 w-[1440px]" data-node-id="495:7396" data-name="TopNavBar">
        <div className="h-[80px] relative shrink-0 w-full" data-node-id="495:7397" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[46px] items-center px-[64px] relative size-full">
            <div className="h-[66px] relative shrink-0 w-[94px]" data-node-id="495:7398">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[80.93%] left-0 max-w-none top-[9.53%] w-full" src={imgBackground} />
              </div>
            </div>
            <div className="content-stretch flex items-center relative shrink-0" data-node-id="495:7399" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans'] font-bold justify-center leading-[0] relative shrink-0 text-[#543821] text-[24px] whitespace-nowrap" data-node-id="495:7400">
                <p className="leading-[31.2px]">ISEP-AT DIAMNIADIO</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-node-id="495:7401" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="495:7402" data-name="Link">
                <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-semibold justify-center leading-[0] relative shrink-0 text-[#51443f] text-[14px] tracking-[0.7px] w-[55px]" data-node-id="495:7403">
                  <p className="leading-[16.8px]">Acceuil</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="495:7404" data-name="Link">
                <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-semibold justify-center leading-[0] relative shrink-0 text-[#51443f] text-[14px] tracking-[0.7px] whitespace-nowrap" data-node-id="495:7405">
                  <p className="leading-[16.8px]">Formations</p>
                </div>
              </div>
              <a href={sitePath("./actualites/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0" data-node-id="495:7406" data-name="Link">
                <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-semibold justify-center leading-[0] relative shrink-0 text-[#51443f] text-[14px] text-left tracking-[0.7px] whitespace-nowrap" data-node-id="495:7407">
                  <p className="leading-[16.8px]">Actualités</p>
                </div>
              </a>
              <button className="border-[var(--color-2,#7c572e)] border-b-2 border-solid content-stretch cursor-pointer flex flex-col items-start pb-[4px] relative shrink-0" data-node-id="495:7408" data-name="Link">
                <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-4,#321607)] text-left tracking-[0.7px] whitespace-nowrap" data-node-id="495:7409">
                  <p className="leading-[16.8px]">A propos</p>
                </div>
              </button>
              <a href={sitePath("./contact/")} className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0" data-node-id="495:7410" data-name="Link">
                <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-semibold justify-center leading-[0] relative shrink-0 text-[#51443f] text-[14px] text-left tracking-[0.7px] whitespace-nowrap" data-node-id="495:7411">
                  <p className="leading-[16.8px]">Contact</p>
                </div>
              </a>
            </div>
            <div className="content-stretch flex gap-[27.65px] items-center pr-[3.64px] relative shrink-0" data-node-id="495:7412" data-name="Container">
              <div className="bg-[#eee] content-stretch flex h-[42px] items-center px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-node-id="495:7413" data-name="Background">
                <div className="relative shrink-0 size-[18px]" data-node-id="495:7414" data-name="Container">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer4} />
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip pb-[11.59px] pt-[11px] px-[12px] relative shrink-0 w-[128px]" data-node-id="495:7416" data-name="Input">
                  <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="495:7417" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Public_Sans'] font-normal justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[16px] w-full" data-node-id="495:7418">
                      <p className="leading-[normal]">Rechercher...</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col h-[57.59px] items-start justify-center pb-[5.99px] pt-[6px] relative shrink-0" data-node-id="495:7419" data-name="Button:css-transform">
                <Button className="flex h-[45.6px] items-center justify-center relative shrink-0 w-[139.65px]" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <MainFooterBody className="absolute h-[1155px] left-0 top-[5846px] w-[1441px]" />
      <div className="absolute content-stretch drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25)] flex flex-col gap-[35px] items-start left-[36px] pb-[80px] pl-[24px] pt-[40px] top-[4640px] w-[1405px]" data-node-id="495:7422" data-name="Section - quipe">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="495:7423" data-name="Heading 2">
          <div className="border-[var(--color-2,#7c572e)] border-l-6 border-solid content-stretch flex flex-col items-start pb-[0.59px] pl-[33px] relative shrink-0" data-node-id="523:12082" data-name="Heading 2">
            <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[48px] w-full" data-node-id="523:12083">
              <p className="leading-[57.6px]">Notre Direction</p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[32px] items-start justify-center relative shrink-0 w-full" data-node-id="495:7425" data-name="Container">
          <div className="bg-[#f9f9f9] border border-[#dadada] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-center p-[33px] relative rounded-[16px] shrink-0 w-[389.33px]" data-node-id="495:7426" data-name="Member 1">
            <div className="border-4 border-[#f3f3f4] border-solid relative rounded-[12px] shrink-0 size-[128px]" data-node-id="495:7427" data-name="Border">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-[4px] relative rounded-[inherit] size-full">
                <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="495:7428" data-name="AB6AXuBXzcXYDfpsqoIdzF1BXSJOFcFXeMYrmX8WLjTiCTzogiUBLcCOtS7gcXOlrZtHgVggM4LNbIBB8iyBALYMrKjrql9iRE2BWYUMRyvqPIsq6oOG-IKK8hZglt-IxiSGd1Rb709tL03W6Z_ihmEFJx8Lgzs0ynMqra2nCcGn5gPWUuMFeJ499d3Y3YAX0wYK_2O8mbkCHHXYMpIQiqkNEa9LkWQ361RcIbhI0PKjZ5vCI5RGp5DQfFk">
                  <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute h-full left-[-12.36%] max-w-none top-0 w-[135.81%]" src={imgAb6AXuBXzcXyDfpsqoIdzF1BxsjoFcFXeMYrmX8WLjTiCTzogiUbLcCOtS7GcXOlrZtHgVggM4LNbIbb8IyBalyMrKjrql9IRe2BwyumRyvqPIsq6OOgIkk8HZgltIxiSGd1Rb709TL03W6ZIhmEfJx8Lgzs0YnMqra2NCcGn5GPwUuMFeJ499D3Y3Yax0WYk2O8MbkChhxyMpIQiqkNEa9LkWq361RcIbhI0PKjZ5VCi5RGp5DQfFk} />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="495:7429" data-name="Heading 3">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[12px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[20px] text-center whitespace-nowrap" data-node-id="495:7430">
                  <p className="leading-[32px] whitespace-pre">{`Dr.  Mouhamadou Moustapha Sarr`}</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="495:7431" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[12px] text-center tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="495:7432">
                  <p className="leading-[16px]">DIRECTEUR GÉNÉRAL</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#f9f9f9] border border-[#dadada] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-center p-[33px] relative rounded-[16px] shrink-0 w-[389.33px]" data-node-id="495:7433" data-name="Member 2">
            <div className="bg-[#eee] border-4 border-[#f3f3f4] border-solid relative rounded-[12px] shrink-0 size-[128px]" data-node-id="495:7434" data-name="Background+Border">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip p-[4px] relative rounded-[inherit] size-full">
                <div className="relative shrink-0 size-[24px]" data-node-id="495:7435" data-name="Container">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer5} />
                </div>
                <div className="h-[128px] relative shrink-0 w-[144px]" data-node-id="520:6704" data-name="image 46">
                  <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage46} />
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="495:7437" data-name="Heading 3">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[12px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[24px] text-center whitespace-nowrap" data-node-id="495:7438">
                  <p className="leading-[32px]">Mr. Amar Diop</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="495:7439" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[12px] text-center tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="495:7440">
                  <p className="leading-[16px]">DIRECTEUR DES ETUDES</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#f9f9f9] border border-[#dadada] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-center p-[33px] relative rounded-[16px] shrink-0 w-[389.34px]" data-node-id="495:7441" data-name="Member 3">
            <div className="bg-[#eee] border-4 border-[#f3f3f4] border-solid relative rounded-[12px] shrink-0 size-[128px]" data-node-id="495:7442" data-name="Background+Border">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip p-[4px] relative rounded-[inherit] size-full">
                <div className="relative shrink-0 size-[24px]" data-node-id="495:7443" data-name="Container">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer5} />
                </div>
                <div className="h-[128px] relative shrink-0 w-[150px]" data-node-id="519:7255" data-name="image 36">
                  <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute h-full left-[-8.28%] max-w-none top-0 w-[100.09%]" src={imgImage36} />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="495:7445" data-name="Heading 3">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[12px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[24px] text-center whitespace-nowrap" data-node-id="495:7446">
                  <p className="leading-[32px]">Salif Sakho</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="495:7447" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[12px] text-center tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="495:7448">
                  <p className="leading-[16px]">RESPONSABLE SCOLARITE</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[32px] items-start justify-center relative shrink-0 w-full" data-node-id="495:7449" data-name="Container">
          <div className="bg-[#f9f9f9] border border-[#dadada] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-center p-[33px] relative rounded-[16px] shrink-0 w-[389.33px]" data-node-id="495:7450" data-name="Member 1">
            <div className="border-4 border-[#f3f3f4] border-solid relative rounded-[12px] shrink-0 size-[128px]" data-node-id="495:7451" data-name="Border">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-[4px] relative rounded-[inherit] size-full">
                <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="495:7452" data-name="AB6AXuBXzcXYDfpsqoIdzF1BXSJOFcFXeMYrmX8WLjTiCTzogiUBLcCOtS7gcXOlrZtHgVggM4LNbIBB8iyBALYMrKjrql9iRE2BWYUMRyvqPIsq6oOG-IKK8hZglt-IxiSGd1Rb709tL03W6Z_ihmEFJx8Lgzs0ynMqra2nCcGn5gPWUuMFeJ499d3Y3YAX0wYK_2O8mbkCHHXYMpIQiqkNEa9LkWQ361RcIbhI0PKjZ5vCI5RGp5DQfFk">
                  <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAb6AXuBXzcXyDfpsqoIdzF1BxsjoFcFXeMYrmX8WLjTiCTzogiUbLcCOtS7GcXOlrZtHgVggM4LNbIbb8IyBalyMrKjrql9IRe2BwyumRyvqPIsq6OOgIkk8HZgltIxiSGd1Rb709TL03W6ZIhmEfJx8Lgzs0YnMqra2NCcGn5GPwUuMFeJ499D3Y3Yax0WYk2O8MbkChhxyMpIQiqkNEa9LkWq361RcIbhI0PKjZ5VCi5RGp5DQfFk1} />
                  </div>
                </div>
                <div className="h-[138px] relative shrink-0 w-[121px]" data-node-id="519:7253" data-name="image 38">
                  <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute h-full left-[-72.24%] max-w-none top-0 w-[172.26%]" src={imgImage38} />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="495:7453" data-name="Heading 3">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[12px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[24px] text-center whitespace-nowrap" data-node-id="495:7454">
                  <p className="leading-[32px]">Libasse Sylla</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="495:7455" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[12px] text-center tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="495:7456">
                  <p className="leading-[16px]">responsable departement tic</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#f9f9f9] border border-[#dadada] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-center p-[33px] relative rounded-[16px] shrink-0 w-[389.33px]" data-node-id="495:7457" data-name="Member 2">
            <div className="bg-[#eee] border-4 border-[#f3f3f4] border-solid relative rounded-[12px] shrink-0 size-[128px]" data-node-id="495:7458" data-name="Background+Border">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip p-[4px] relative rounded-[inherit] size-full">
                <div className="h-[161px] relative shrink-0 w-[145px]" data-node-id="512:11899" data-name="image 45">
                  <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute h-[88.83%] left-[-18.34%] max-w-none top-[9.11%] w-[147.98%]" src={imgImage45} />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="495:7461" data-name="Heading 3">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[12px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[24px] text-center whitespace-nowrap" data-node-id="495:7462">
                  <p className="leading-[32px]">Quelque Chose Diallo</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="495:7463" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[12px] text-center tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="495:7464">
                  <p className="leading-[16px]">RESPONSABLE DEPARTEMENT AUTOMOBILE</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#f9f9f9] border border-[#dadada] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-center p-[33px] relative rounded-[16px] shrink-0 w-[389.34px]" data-node-id="495:7465" data-name="Member 3">
            <div className="bg-[#eee] border-4 border-[#f3f3f4] border-solid relative rounded-[12px] shrink-0 size-[128px]" data-node-id="495:7466" data-name="Background+Border">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip p-[4px] relative rounded-[inherit] size-full">
                <div className="relative shrink-0 size-[24px]" data-node-id="495:7467" data-name="Container" />
                <div className="h-[180px] relative shrink-0 w-[140px]" data-node-id="519:7261" data-name="image 41">
                  <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage41} />
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="495:7469" data-name="Heading 3">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[12px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[24px] text-center whitespace-nowrap" data-node-id="495:7470">
                  <p className="leading-[32px]">Quelque Chose Diop</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="495:7471" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[12px] text-center tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="495:7472">
                  <p className="leading-[16px]">RESPONSABLE COMMUNICATION</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#f3f3f4] content-stretch flex flex-col items-start left-0 px-[24px] py-[80px] top-[1725px] w-[1442px]" data-node-id="495:7473" data-name="Section - Mission/Vision/Valeurs">
        <div className="content-stretch flex gap-[32px] items-start justify-center relative shrink-0 w-full" data-node-id="495:7474" data-name="Container">
          <div className="bg-[#f9f9f9] content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[8px] items-start p-[32px] relative rounded-[8px] shrink-0 w-[470px]" data-node-id="495:7475" data-name="Background+Shadow">
            <div className="bg-[rgba(50,22,7,0.1)] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[48px]" data-node-id="495:7476" data-name="Overlay">
              <div className="relative shrink-0 size-[25px]" data-node-id="495:7477" data-name="Container">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer6} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[8px] relative shrink-0 w-full" data-node-id="495:7479" data-name="Heading 3">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="495:7480">
                <p className="leading-[32px]">Mission</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="495:7481" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="495:7482">
                <p className="leading-[24px] mb-0">Former des techniciens supérieurs</p>
                <p className="leading-[24px] mb-0">hautement qualifiés, directement</p>
                <p className="leading-[24px] mb-0">opérationnels, en adéquation avec les</p>
                <p className="leading-[24px]">{`besoins du marché de l'emploi.`}</p>
              </div>
            </div>
          </div>
          <div className="bg-[#f9f9f9] content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[8px] items-start pb-[56px] pt-[32px] px-[32px] relative rounded-[8px] shrink-0 w-[389.33px]" data-node-id="495:7483" data-name="Background+Shadow">
            <div className="bg-[rgba(50,22,7,0.1)] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[48px]" data-node-id="495:7484" data-name="Overlay">
              <div className="h-[18.75px] relative shrink-0 w-[27.5px]" data-node-id="495:7485" data-name="Container">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer7} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[8px] relative shrink-0 w-full" data-node-id="495:7487" data-name="Heading 3">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="495:7488">
                <p className="leading-[32px]">Vision</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="495:7489" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="495:7490">
                <p className="leading-[24px] mb-0">{`Devenir l'institution de référence en`}</p>
                <p className="leading-[24px] mb-0">{`Afrique de l'Ouest pour l'enseignement`}</p>
                <p className="leading-[24px]">professionnel technologique et numérique.</p>
              </div>
            </div>
          </div>
          <div className="bg-[#f9f9f9] content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[8px] items-start pb-[56px] pt-[32px] px-[32px] relative rounded-[8px] shrink-0 w-[389.34px]" data-node-id="495:7491" data-name="Background+Shadow">
            <div className="bg-[rgba(50,22,7,0.1)] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[48px]" data-node-id="495:7492" data-name="Overlay">
              <div className="h-[21.375px] relative shrink-0 w-[24.063px]" data-node-id="495:7493" data-name="Container">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer8} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[8px] relative shrink-0 w-full" data-node-id="495:7495" data-name="Heading 3">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="495:7496">
                <p className="leading-[32px]">Valeurs</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="495:7497" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="495:7498">
                <p className="leading-[24px] mb-0">Excellence, Innovation, Intégrité, et</p>
                <p className="leading-[24px] mb-0">Engagement envers le développement</p>
                <p className="leading-[24px]">socio-économique de notre communauté.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[rgba(226,226,226,0.3)] content-stretch flex flex-col items-start left-0 pb-[64px] pl-[71px] pr-[64px] pt-[63px] right-[-2px] top-[2156px]" data-node-id="512:11765" data-name="Section - 6. Approche APC">
        <div className="content-stretch flex flex-col gap-[64px] items-start pr-[64px] relative shrink-0 w-full" data-node-id="512:11766" data-name="Container">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="512:11767" data-name="Container">
            <div className="border-[#7c572e] border-l-4 border-solid h-[42px] relative shrink-0 w-[604px]" data-node-id="523:11904" data-name="Heading 3">
              <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Plus_Jakarta_Sans'] font-bold justify-center leading-[0] left-[24px] text-[#321607] text-[40px] top-[21px] whitespace-nowrap" data-node-id="523:11905">
                <p className="leading-[42px]">L’approche par les compétences (APC)</p>
              </div>
            </div>
          </div>
          <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[_265.98px] relative shrink-0 w-full" data-node-id="512:11771" data-name="Container">
            <div className="bg-[#f9f9f9] border border-[rgba(124,87,46,0.1)] border-solid col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch p-[33px] relative rounded-[8px] row-1 self-start shrink-0" data-node-id="512:11772" data-name="Background+Border">
              <div className="[word-break:break-word] flex flex-col font-['Material_Symbols_Outlined'] justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[64px] tracking-[-1.28px] whitespace-nowrap" data-node-id="512:11773">
                <p className="leading-[70.4px]">school</p>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="512:11774" data-name="Heading 3">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[7.89px] relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="512:11775">
                    <p className="leading-[33.6px]">Pédagogie Inversée</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="512:11776" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="512:11777">
                    <p className="leading-[24px] mb-0">{`L'étudiant est acteur de son`}</p>
                    <p className="leading-[24px] mb-0">apprentissage. La théorie sert la</p>
                    <p className="leading-[24px]">pratique immédiate en atelier.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#f9f9f9] border border-[rgba(124,87,46,0.1)] border-solid col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch p-[33px] relative rounded-[8px] row-1 self-start shrink-0" data-node-id="512:11778" data-name="Background+Border">
              <div className="[word-break:break-word] flex flex-col font-['Material_Symbols_Outlined'] justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[64px] tracking-[-1.28px] whitespace-nowrap" data-node-id="512:11779">
                <p className="leading-[70.4px]">settings_accessibility</p>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="512:11780" data-name="Heading 3">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[7.89px] relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="512:11781">
                    <p className="leading-[33.6px]">Immersion Industrielle</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="512:11782" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="512:11783">
                    <p className="leading-[24px] mb-0">50% du temps de formation est passé</p>
                    <p className="leading-[24px] mb-0">dans des situations professionnelles</p>
                    <p className="leading-[24px]">réelles ou simulées.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#f9f9f9] border border-[rgba(124,87,46,0.1)] border-solid col-3 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch p-[33px] relative rounded-[8px] row-1 self-start shrink-0" data-node-id="512:11784" data-name="Background+Border">
              <div className="[word-break:break-word] flex flex-col font-['Material_Symbols_Outlined'] justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[64px] tracking-[-1.28px] whitespace-nowrap" data-node-id="512:11785">
                <p className="leading-[70.4px]">emoji_events</p>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="512:11786" data-name="Heading 3">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[7.89px] relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#321607] text-[24px] w-full" data-node-id="512:11787">
                    <p className="leading-[33.6px]">Validation Certifiante</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="512:11788" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="512:11789">
                    <p className="leading-[24px] mb-0">Des blocs de compétences validés par</p>
                    <p className="leading-[24px] mb-0">des jurys de professionnels du secteur</p>
                    <p className="leading-[24px]">privé.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25)] flex flex-col gap-[64px] items-start left-0 pb-[64px] pl-[78px] pr-[64px] pt-[63px] top-[2691px] w-[1440px]" data-node-id="512:11791" data-name="Section - 7. Pourquoi ISEP (8 Cartes)">
        <div className="border-[var(--color-2,#7c572e)] border-l-6 border-solid content-stretch flex flex-col items-start pb-[0.59px] pl-[33px] relative shrink-0" data-node-id="512:11792" data-name="Heading 2">
          <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[40px] w-full" data-node-id="512:11793">
            <p className="leading-[57.6px]">Pourquoi nous choisir ?</p>
          </div>
        </div>
        <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[__138px_138px] relative shrink-0 w-full" data-node-id="512:11794" data-name="Container">
          <div className="bg-white border border-[rgba(131,116,110,0.1)] border-solid col-1 content-stretch drop-shadow-[0px_0px_10px_rgba(200,154,107,0.15)] flex flex-col gap-[4px] items-start justify-self-stretch p-[17px] relative rounded-[4px] row-1 self-start shrink-0" data-node-id="512:11795" data-name="Background+Border+Shadow">
            <div className="relative shrink-0 w-full" data-node-id="512:11796" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[18px] w-full" data-node-id="512:11797">
                  <p className="leading-[28px]">01</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="512:11798" data-name="Heading 4">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] w-full" data-node-id="512:11799">
                  <p className="leading-[24px]">Campus Ultra-moderne</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="512:11800" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[14px] w-full" data-node-id="512:11801">
                  <p className="leading-[20px] mb-0">Situé au cœur de la cité de</p>
                  <p className="leading-[20px]">{`l'émergence à Diamniadio.`}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border border-[rgba(131,116,110,0.1)] border-solid col-2 content-stretch flex flex-col gap-[4px] items-start justify-self-stretch p-[17px] relative rounded-[4px] row-1 self-start shrink-0" data-node-id="512:11802" data-name="Background+Border">
            <div className="relative shrink-0 w-full" data-node-id="512:11803" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[18px] w-full" data-node-id="512:11804">
                  <p className="leading-[28px]">02</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="512:11805" data-name="Heading 4">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] w-full" data-node-id="512:11806">
                  <p className="leading-[24px]">Équipements High-Tech</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="512:11807" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[14px] w-full" data-node-id="512:11808">
                  <p className="leading-[20px] mb-0">Laboratoires équipés des dernières</p>
                  <p className="leading-[20px]">technologies mondiales.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border border-[rgba(131,116,110,0.1)] border-solid col-3 content-stretch flex flex-col gap-[4px] items-start justify-self-stretch p-[17px] relative rounded-[4px] row-1 self-start shrink-0" data-node-id="512:11809" data-name="Background+Border">
            <div className="relative shrink-0 w-full" data-node-id="512:11810" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[18px] w-full" data-node-id="512:11811">
                  <p className="leading-[28px]">03</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="512:11812" data-name="Heading 4">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] w-full" data-node-id="512:11813">
                  <p className="leading-[24px]">Partenariats Forts</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="512:11814" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[14px] w-full" data-node-id="512:11815">
                  <p className="leading-[20px] mb-0">Collaboration avec des géants</p>
                  <p className="leading-[20px]">comme Huawei, Orange, Volvo.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border border-[rgba(131,116,110,0.1)] border-solid col-4 content-stretch flex flex-col gap-[4px] items-start justify-self-stretch p-[17px] relative rounded-[4px] row-1 self-start shrink-0" data-node-id="512:11816" data-name="Background+Border">
            <div className="relative shrink-0 w-full" data-node-id="512:11817" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[18px] w-full" data-node-id="512:11818">
                  <p className="leading-[28px]">04</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="512:11819" data-name="Heading 4">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] w-full" data-node-id="512:11820">
                  <p className="leading-[24px]">Vie Étudiante</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="512:11821" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[14px] w-full" data-node-id="512:11822">
                  <p className="leading-[20px] mb-0">Clubs robotique, sport,</p>
                  <p className="leading-[20px]">entrepreneuriat et culture.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border border-[rgba(131,116,110,0.1)] border-solid col-1 content-stretch flex flex-col gap-[4px] items-start justify-self-stretch p-[17px] relative rounded-[4px] row-2 self-start shrink-0" data-node-id="512:11823" data-name="Background+Border">
            <div className="relative shrink-0 w-full" data-node-id="512:11824" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[18px] w-full" data-node-id="512:11825">
                  <p className="leading-[28px]">05</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="512:11826" data-name="Heading 4">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] w-full" data-node-id="512:11827">
                  <p className="leading-[24px]">Corps Professoral</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="512:11828" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[14px] w-full" data-node-id="512:11829">
                  <p className="leading-[20px] mb-0">Formateurs certifiés et experts</p>
                  <p className="leading-[20px]">venus du monde industriel.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border border-[rgba(131,116,110,0.1)] border-solid col-2 content-stretch flex flex-col gap-[4px] items-start justify-self-stretch p-[17px] relative rounded-[4px] row-2 self-start shrink-0" data-node-id="512:11830" data-name="Background+Border">
            <div className="relative shrink-0 w-full" data-node-id="512:11831" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[18px] w-full" data-node-id="512:11832">
                  <p className="leading-[28px]">06</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="512:11833" data-name="Heading 4">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] w-full" data-node-id="512:11834">
                  <p className="leading-[24px]">Innovation Lab</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="512:11835" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[14px] w-full" data-node-id="512:11836">
                  <p className="leading-[20px] mb-0">Incubateur interne pour les</p>
                  <p className="leading-[20px]">startups de nos étudiants.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border border-[rgba(131,116,110,0.1)] border-solid col-3 content-stretch flex flex-col gap-[4px] items-start justify-self-stretch p-[17px] relative rounded-[4px] row-2 self-start shrink-0" data-node-id="512:11837" data-name="Background+Border">
            <div className="relative shrink-0 w-full" data-node-id="512:11838" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[18px] w-full" data-node-id="512:11839">
                  <p className="leading-[28px]">07</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="512:11840" data-name="Heading 4">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] w-full" data-node-id="512:11841">
                  <p className="leading-[24px]">Mobilité</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="512:11842" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[14px] w-full" data-node-id="512:11843">
                  <p className="leading-[20px] mb-0">Échanges académiques avec des</p>
                  <p className="leading-[20px]">instituts internationaux.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border border-[rgba(131,116,110,0.1)] border-solid col-4 content-stretch flex flex-col gap-[4px] items-start justify-self-stretch p-[17px] relative rounded-[4px] row-2 self-start shrink-0" data-node-id="512:11844" data-name="Background+Border">
            <div className="relative shrink-0 w-full" data-node-id="512:11845" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[18px] w-full" data-node-id="512:11846">
                  <p className="leading-[28px]">08</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="512:11847" data-name="Heading 4">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-normal justify-center leading-[0] relative shrink-0 text-[#321607] text-[16px] w-full" data-node-id="512:11848">
                  <p className="leading-[24px]">Futur Assuré</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="512:11849" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[14px] w-full" data-node-id="512:11850">
                  <p className="leading-[20px] mb-0">Accompagnement personnalisé</p>
                  <p className="leading-[20px]">vers le premier emploi.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute border border-black border-solid content-stretch flex flex-col items-start left-0 overflow-clip pl-[64px] pr-[544px] py-[128px] right-0 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[3348px]" data-node-id="512:11851" data-name="Section - 8. Pôle TIC Immersif">
        <div className="absolute bg-gradient-to-r content-stretch flex flex-col from-[34.135%] from-black inset-[-1px_-1px_-0.78px_-1px] items-start justify-center to-[#51443f] to-[83.654%]" data-node-id="512:11852" data-name="Background">
          <div className="flex-[1_0_0] min-h-px opacity-30 relative w-full" data-node-id="512:11853" data-name="ADBb0ujWhzBbRK3vJpJbSA3o6Xqm-cHdw8kupPMxaPZcXvQzD_6hsouhi0jCq6ci_FQsQlKb58reL53MGBa2KJLKL5TRBXVMoEdro3dsK7gPSSilAGnOrzHMavNdCmUhe7224q05pGkYN_n5x0O9Ny1GfkvgmZcu0hOlDBGpg1wrfXUVXQKHNf0Fwya4kwsIdDMLxDbMifGxQxXUKdLxXjYWpliy0UVNODW78eSlRDQnio8c_4pZNWHCy6tlLQ">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[119.81%] left-0 max-w-none top-[-9.9%] w-full" src={imgAdBb0UjWhzBbRk3VJpJbSa3O6XqmCHdw8KupPMxaPZcXvQzD6Hsouhi0JCq6CiFQsQlKb58ReL53MgBa2Kjlkl5TrbxvMoEdro3DsK7GPsSilAGnOrzHMavNdCmUhe7224Q05PGkYnN5X0O9Ny1GfkvgmZcu0HOlDbGpg1WrfXuvxqkhNf0Fwya4KwsIdDmLxDbMifGxQxXuKdLxXjYWpliy0Uvnodw78ESlRdQnio8C4PZnwhCy6TlLq} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[32px] items-start max-w-[672px] relative shrink-0 w-full" data-node-id="512:11854" data-name="Container">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="512:11855" data-name="Heading 2">
            <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-bold justify-center leading-[0] relative shrink-0 text-[64px] text-white tracking-[-1.28px] w-full" data-node-id="512:11856">
              <p className="leading-[70.4px] mb-0">{`Dominez l'Ère`}</p>
              <p className="leading-[70.4px] text-[color:var(--color-3,#c89a6b)]">Numérique</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start opacity-80 relative shrink-0 w-full" data-node-id="512:11857" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white w-full" data-node-id="512:11858">
              <p className="leading-[24px] mb-0">{`Notre pôle TIC forme les architectes du futur numérique. De l'IA à la cybersécurité, nous`}</p>
              <p className="leading-[24px]">fournissons les outils pour coder le monde de demain.</p>
            </div>
          </div>
          <div className="content-stretch flex items-start pt-[32px] relative shrink-0 w-full" data-node-id="512:11859" data-name="Container">
            <a className="bg-[var(--color-3,#c89a6b)] content-stretch cursor-pointer flex gap-[8px] items-center p-[16px] relative rounded-[64px] self-stretch shrink-0" data-node-id="512:11860" data-name="Background">
              <div className="relative shrink-0 size-[18px]" data-node-id="512:11861" data-name="Container">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer9} />
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="512:11863" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-left text-white whitespace-nowrap" data-node-id="512:11864">
                  <p className="leading-[24px]">Pôle Informatique</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
      <div className="absolute bg-white content-stretch flex flex-col h-[695px] items-start left-0 overflow-clip py-[128px] right-0 top-[3945px]" data-node-id="512:11870" data-name="Section - 10. Pôle Automobile Immersif">
        <div className="gap-x-[64px] gap-y-[64px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_395.19px] max-w-[1280px] px-[64px] relative shrink-0 w-full" data-node-id="512:11871" data-name="Container">
          <div className="col-1 content-stretch flex flex-col gap-[6.8px] items-start justify-self-stretch pt-[44px] relative row-1 self-center shrink-0" data-node-id="512:11872" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#7c572e] text-[16px] tracking-[1.6px] uppercase whitespace-nowrap" data-node-id="512:11873">
              <p className="leading-[24px]">HIGH PERFORMANCE ENGINEERING</p>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="512:11874" data-name="Heading 2">
              <div className="[word-break:break-word] flex flex-col font-['Montserrat'] font-semibold justify-center leading-[0] relative shrink-0 text-[#321607] text-[48px] w-full" data-node-id="512:11875">
                <p className="leading-[57.6px] mb-0">Révolutionnez la</p>
                <p className="leading-[57.6px] text-[#7c572e]">Mobilité</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pb-[22px] pt-[25.2px] relative shrink-0 w-full" data-node-id="512:11876" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#51443f] text-[16px] w-full" data-node-id="512:11877">
                <p className="leading-[24px] mb-0">{`Nos ateliers sont le reflet de l'industrie 4.0. Nous formons des`}</p>
                <p className="leading-[24px] mb-0">{`techniciens capables d'intervenir sur les véhicules hybrides,`}</p>
                <p className="leading-[24px]">électriques et autonomes.</p>
              </div>
            </div>
            <a className="bg-[#7c572e] content-stretch cursor-pointer flex gap-[10px] h-[56px] items-center p-[16px] relative rounded-[64px] shrink-0 w-full" data-node-id="551:15698" data-name="Background">
              <div className="relative shrink-0 size-[18px]" data-node-id="551:15699" data-name="Container">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer9} />
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="551:15701" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-left text-white whitespace-nowrap" data-node-id="551:15702">
                  <p className="leading-[24px]">Pôle Automobile</p>
                </div>
              </div>
            </a>
            <div className="h-[124px] relative shrink-0 w-full" data-node-id="512:11878" data-name="Container" />
          </div>
          <div className="col-2 content-stretch flex flex-col items-start justify-self-start relative row-1 self-stretch shrink-0 w-[672px]" data-node-id="512:11891" data-name="Container">
            <div className="absolute border-2 border-[#7c572e] border-solid inset-[-16px_-16px_-15.69px_-16px] rounded-[16px]" data-node-id="512:11892" data-name="Border" />
            <div className="aspect-[544/303.8800048828125] relative rounded-[16px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] shrink-0 w-full" data-node-id="512:11893" data-name="ADBb0uj2Txf6L0cZus2rJHOa-RA4JhE5LPxfnrEZHo4s60LwiD7BTix_IYWx0kreXpONgE851LILCCwTJZBpDXbAuweejmhawztAGhKh17LtduHowJ-xb0217LNDd11YuqAMOPPLXblnXalwjDe5941Y-ARzjX30rwoxy4Wbr31OXIiouPwrNpif_7q2ppaN52NkipmGaw6JRkjdg2cTtS7yqxC8osWUWiHmxSK3PONIv2Ml7QDeUrS8cw0FVv8">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgAdBb0Uj2Txf6L0CZus2RJhOaRa4JhE5LPxfnrEzHo4S60LwiD7BTixIyWx0KreXpONgE851LilcCwTjzBpDXbAuweejmhawztAGhKh17LtduHowJXb0217LnDd11YuqAmopplXblnXalwjDe5941YARzjX30Rwoxy4Wbr31OxIiouPwrNpif7Q2PpaN52NkipmGaw6JRkjdg2CTtS7YqxC8OsWuWiHmxSk3PonIv2Ml7QDeUrS8Cw0FVv8} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
