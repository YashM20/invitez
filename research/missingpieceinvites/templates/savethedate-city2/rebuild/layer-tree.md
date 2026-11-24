# savethedate-city2 — Framer layer tree

Demo: https://www.missingpieceinvites.com/demos/savethedate-city2 · page source: `../../framer-source/src/fuKaX0xNTpfD20C0tbLCacIHnDkaOiy8nYJMUcwcyJM/framerusercontent.com/modules/cozsW6wVCyfgbxa0tskv/Y23KzZPih9QlziannV6e/AiXqSsjUI.js`

Breakpoints: **Phone** `(max-width: 809.98px)` (`.framer-v-jwicln`), **Desktop** `(min-width: 1200px)` (`.framer-v-19iovep`), **Tablet** `(min-width: 810px) and (max-width: 1199.98px)` (`.framer-v-4ksu2c`)

Page height: mobile 5438px · desktop 4389px

Legend: `M`/`D` = measured box on mobile (390w) / desktop (1440w) as `x,y w×h` in document px; `css` = authored Framer CSS (Desktop base → `Phone:` overrides); trivial unnamed wrappers are collapsed. Full data incl. computed styles: `layer-tree.json`.

## Page
- **(unnamed)** _frame_ `.framer-19iovep` — M 0,0 390×5438 · D 0,0 1440×4389
  - css: background-color:#ffffff; display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:1200px; · Phone: background-color:#7e8da8; width:390px
  - computed(M): overflow:clip; backgroundColor:rgb(126, 141, 168)
  - **Smooth Scroll** _code-component: Smooth Scroll_ `.framer-1l20myd-container` — M hidden · D hidden
    - css: height:auto; position:relative; width:auto
    - props: Intensity=16
    - props by breakpoint: {"Phone": {"intensity": 20}}
  - **Main Container** _frame_ `.framer-1lelguc` — M 0,0 390×5438 · D 0,0 1440×4389
    - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%
    - **Watermark** _frame_ `.framer-ii6v2e` — M 0,10 390×1 · D 0,130 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:130px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - **Watermark** _component: Watermark_ `.framer-1s7f83k-container` — M 24,507 343×77 · D 991,449 327×73
        - css: height:73px; left:calc(80.16666666666669% - 327px / 2); position:absolute; top:calc(35500% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(53500% - 77px / 2); width:343px
        - computed(M): position:absolute; top:496.5px; zIndex:3; opacity:0.37
    - **Watermark** _frame_ `.framer-18bl2iw` — M 0,10 390×1 · D – · hidden on Desktop,Tablet
      - css: bottom:0px; display:flex; flex-direction:row; gap:10px; height:1px; padding:0px; position:sticky; top:10px; width:100%; z-index:10
      - computed(M): position:sticky; top:10px; zIndex:10
      - **Watermark** _component: Watermark_ `.framer-84hx0c-container` — M 24,670 343×77 · D –
        - css: height:77px; left:calc(50.00000000000002% - 343px / 2); position:absolute; top:calc(69800% - 77px / 2); width:343px; z-index:3
        - computed(M): position:absolute; top:659.5px; zIndex:3; opacity:0.37
      - **Trans** _image_ `.framer-rqqkvd` — M 0,10 392×850 · D –
        - css: aspect-ratio:0.4612676056338028 / 1; height:auto; left:0px; position:absolute; right:-2px; top:0px; z-index:9
        - computed(M): position:absolute; top:0px; zIndex:9
        - asset: `assets/images/CrkrJDdeoM65OHFWoOmjt0Jln9Y.png` (393×852, fit fill)
    - **Watermark** _frame_ `.framer-15s66gi` — M 0,10 390×1 · D 0,130 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:130px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - **Watermark** _component: Watermark_ `.framer-gvop63-container` — M 24,357 343×77 · D 167,448 327×73
        - css: height:73px; left:calc(22.91666666666669% - 327px / 2); position:absolute; top:calc(35400% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(38500% - 77px / 2); width:343px
        - computed(M): position:absolute; top:346.5px; zIndex:3; opacity:0.37
    - **Buy button stack** _frame_ `.framer-qwlorg` — M 0,620 390×1 · D 0,2 1440×1
      - css: bottom:10px; display:flex; flex-direction:row; gap:10px; height:1px; padding:0px; position:sticky; top:0px; width:100%; z-index:10; · Phone: top:620px
      - computed(M): position:sticky; top:620px; zIndex:10
      - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
      - **Floating button** _component: Floating button_ `.framer-1qwh3d5-container` — M 72,636 246×48 · D 1154,29 246×48
        - css: height:48px; position:absolute; right:40px; top:27px; width:auto; z-index:3; · Phone: left:50%; right:unset; top:16px
        - computed(M): position:absolute; top:16px; zIndex:3; transform:matrix(1, 0, 0, 1, -123, 0)
        - fx: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
        - fx on Phone: in-view: enter {opacity:0} -> visible [type=spring duration=2 bounce=0.2 delay=2]; exit {opacity:0}; once=False threshold=0 | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
        - props: JuLpviV81=IN, 1999, INR
US, 22, USD
CA, 29, CAD
GB, 16, GBP
AU, 30, AUD
NZ, 35, NZD
SG, 27, SGD
AE, 76, AED
SA, 87, SAR
QA, 76, QAR
KW, 7, KWD
BH, 8, BHD
OM, 8, OMR
CH, 17, CHF
DE, 18, EUR
FR, 18, EUR
IT, 18, EUR
ES, 18, EUR
NL, 18, EUR
BE, 18, EUR
AT, 18, EUR
IE, 18, EUR
SE, 207, SEK
NO, 216, NOK
DK, 135, DKK
PL, 78, PLN
CZ, 443, CZK
HU, 7200, HUF
TR, 860, TRY
JP, 3369, JPY
CN, 141, CNY
HK, 165, HKD
TW, 730, TWD
MY, 85, MYR
TH, 760, THB
ID, 375000, IDR
PH, 1400, PHP
ZA, 380, ZAR
KE, 3000, KES
EG, 1200, EGP
BR, 115, BRL
MX, 395, MXN
PK, 5900, PKR
BD, 2550, BDT
LK, 7000, LKR; Link=https://rzp.io/rzp/savethedatecity2; Variant=Buy button - 1999
        - props by breakpoint: {"Phone": {"transformTemplate": {"$ref": "transformTemplate1", "$expr": "(_,t)=>`translateX(-50%) ${t}`"}}}
    - **Watermark** _frame_ `.framer-15afyjz` — M 0,10 390×1 · D 0,100 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:100px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - **Watermark** _component: Watermark_ `.framer-vmjixx-container` — M 24,229 343×77 · D 557,208 327×73
        - css: height:73px; left:calc(50.00000000000002% - 327px / 2); position:absolute; top:calc(14400% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(25700% - 77px / 2); width:343px
        - computed(M): position:absolute; top:218.5px; zIndex:3; opacity:0.37
    - **Watermark** _frame_ `.framer-pydjg2` — M 0,10 390×1 · D 0,150 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:150px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - **Watermark** _component: Watermark_ `.framer-n0d077-container` — M 24,54 343×77 · D 557,670 327×73
        - css: height:73px; left:calc(50.00000000000002% - 327px / 2); position:absolute; top:calc(55600% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(8200% - 77px / 2); width:343px
        - computed(M): position:absolute; top:43.5px; zIndex:3; opacity:0.37
    - **Section 1** _frame_ `.framer-1hns9li` — M 0,6 390×844 · D 0,5 1440×900
      - css: display:flex; flex-direction:column; gap:10px; height:100vh; padding:0px; position:relative; width:100%; · Phone: padding:0px 0px 150px 0px
      - **Content** _frame_ `.framer-14or7w2` — M 0,6 390×273 · D 0,5 1440×444
        - css: display:flex; flex-direction:column; gap:36px; height:min-content; padding:0px; position:relative; width:100%; · Phone: gap:0px
        - **CAR** _frame_ `.framer-uhwxq9` — M -120,388 631×423 · D 205,315 1030×702
          - css: aspect-ratio:1.4675694939415538 / 1; height:auto; left:50%; position:absolute; top:310px; width:1030px; z-index:9; · Phone: height:423px; left:calc(50.00000000000002% - 631px / 2); top:382px; width:631px; z-index:8
          - computed(M): position:absolute; top:382px; zIndex:8
          - fx: appear(on load, optimized): {scale:2, x:-920, y:340} -> {identity} [type=spring delay=0 stiffness=70 damping=53 mass=1.6]
          - fx: scroll-transform (trigger=onScrollTarget, viewportThreshold=0.5): @start {identity} -> @ref {scale:0.2, x:911, y:-16}
          - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
          - fx on Phone: appear(on load, optimized): {scale:1.9, x:-660, y:250} -> {identity} [type=spring delay=0 stiffness=70 damping=73 mass=1.6] | scroll-transform (trigger=onScrollTarget, viewportThreshold=0.5): @start {identity} -> @ref {scale:0.2, x:290, y:-20} | transformTemplate: None
          - fx on Tablet: appear(on load, optimized): {scale:2, x:-920, y:340} -> {identity} [type=spring delay=0 stiffness=70 damping=53 mass=1.6] | scroll-transform (trigger=onScrollTarget, viewportThreshold=0.5): @start {identity} -> @ref {scale:0.2, x:521, y:-226} | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
        - **SKY** _image_ `.framer-9vrac1` — M 0,6 390×844 · D 0,5 1440×900
          - css: height:100vh; left:0px; position:absolute; right:0px; top:0px; z-index:0
          - computed(M): position:absolute; top:0px; zIndex:0
          - asset: `assets/images/hrK85fLz3JMomYR8SI0Gn21Lnn0.png` (1569×1056, fit fill)
          - fx on Phone: parallax: speed=70% offset=0 adjustPosition=False
        - **Names + Lanterns 2** _frame_ `.framer-5rffsp` — M 0,6 390×273 · D 0,5 1440×444
          - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:122px 0px 122px 0px; position:relative; width:100%; · Phone: padding:63px 0px 63px 0px; z-index:10
          - computed(M): zIndex:10; mixBlendMode:hard-light
          - **Couple's names 4** _component: Couple's names 4_ `.framer-1s8hic6-container` — M 0,69 390×147 · D 0,127 1440×200
            - css: height:auto; position:relative; width:1px
            - props: Name 2=KANIKA; Name 1=ABHISHEK; Variant=Desktop
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
    - **Section 2** _image_ `.framer-txexzy` — M 0,850 390×3659 · D 0,905 1440×2584
      - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px 0px 14px 0px; position:relative; width:100%; z-index:2; · Phone: z-index:3
      - computed(M): zIndex:3
      - asset: `assets/images/CxMq9eNVYFWeipRkOH7L6BF7EV4.png` (1350×3716, fit fill)
      - **Breaker** _frame_ `.framer-gt29do` — M 0,850 390×12 · D 0,905 1440×26
        - css: display:flex; flex-direction:column; gap:10px; height:26px; padding:0px; position:relative; width:100%; z-index:4; · Phone: height:12px; z-index:2
        - computed(M): zIndex:2
      - **Save the date** _frame_ `.framer-19ofyd4` — M 0,872 390×317 · D 0,941 1440×714
        - css: display:flex; flex-direction:column; gap:97px; height:min-content; padding:300px 0px 200px 0px; position:relative; width:100%; z-index:2; · Phone: padding:125px 30px 24px 30px
        - computed(M): zIndex:2
        - **Content** _frame_ `.framer-1i31j47` — M 30,997 330×168 · D 0,1241 1440×214
          - css: display:flex; flex-direction:column; gap:57px; height:min-content; padding:0px 300px 0px 300px; position:relative; width:100%; · Phone: gap:45px; padding:0px 30px 0px 30px
          - computed(M): overflow:clip
          - **Heading** _frame_ `.framer-17boatl` — M 60,997 270×168 · D 300,1241 840×214
            - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px; position:relative; width:100%
            - computed(M): overflow:clip
            - **Title** _text_ `.framer-1heazad` — M 60,997 270×108 · D 481,1241 479×168
              - css: height:auto; position:relative; width:479px; · Phone: width:100%
              - text: “Save the date” — font(M): Aboreto 45px/54px w400 ls normal #820050 — font(D): Aboreto 70px/84px w400 ls normal #820050
            - **Sub-heading** _text_ `.framer-urm81l` — M 60,1115 270×50 · D 481,1419 479×36
              - css: height:auto; position:relative; width:479px; · Phone: width:100%
              - text: “FOR THE FOLLWING EVENTS” — font(M): Aboreto 21px/25.2px w400 ls normal #820050 — font(D): Aboreto 30px/36px w400 ls normal #820050
      - **Events** _frame_ `.framer-cd2ctp` — M 0,1199 390×2832 · D 0,1665 1440×1220
        - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%; · Phone: gap:0px 0px
        - **Card 1** _component: Event Card 2_ `.framer-d3nnbl-container` — M -93,1199 577×472 · D 235,1665 480×400
          - css: height:400px; position:relative; width:480px; · Phone: height:auto; width:577px; z-index:2
          - computed(M): zIndex:2
          - props: Event=Mehendi; Time=Dinner; Date=Friday, March 9th 2026; Venue=; Variant=Event Card - Desktop
          - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
        - **Card 2** _component: Event Card 2_ `.framer-tp685z-container` — M -93,1671 577×472 · D 725,1665 480×400
          - css: height:400px; position:relative; width:480px; · Phone: height:auto; width:577px; z-index:2
          - computed(M): zIndex:2
          - props: Event=Haldi; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Rambagh, Jaipur; Variant=Event Card - Desktop
          - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
        - **Card 3** _component: Event Card 2_ `.framer-prxbyc-container` — M -93,2143 577×472 · D 235,2075 480×400
          - css: height:400px; position:relative; width:480px; · Phone: height:auto; width:577px; z-index:2
          - computed(M): zIndex:2
          - props: Event=Cocktail; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Rambagh, Jaipur; Variant=Event Card - Desktop
          - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
        - **Card 4** _component: Event Card 2_ `.framer-19e6kd0-container` — M -93,2615 577×472 · D 725,2075 480×400
          - css: height:400px; position:relative; width:480px; · Phone: height:auto; width:577px; z-index:2
          - computed(M): zIndex:2
          - props: Event=Engagement; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Rambagh, Jaipur; Variant=Event Card - Desktop
          - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
        - **Card 5** _component: Event Card 2_ `.framer-cvsc7g-container` — M -93,3087 577×472 · D 235,2485 480×400
          - css: height:400px; position:relative; width:480px; · Phone: height:auto; width:577px; z-index:2
          - computed(M): zIndex:2
          - props: Event=Wedding; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Rambagh, Jaipur; Variant=Event Card - Desktop
          - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
        - **Card 6** _component: Event Card 2_ `.framer-k8qlj7-container` — M -93,3559 577×472 · D 725,2485 480×400
          - css: height:400px; position:relative; width:480px; · Phone: height:auto; width:577px; z-index:2
          - computed(M): zIndex:2
          - props: Event=Reception; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Rambagh, Jaipur; Variant=Event Card - Desktop
          - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
      - **(unnamed)** _frame_ `.framer-r4o35b` — M 0,4041 390×454 · D 0,2895 1440×580
        - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:164px 0px 164px 0px; position:relative; width:100%; · Phone: padding:164px 70px 164px 70px
        - computed(M): overflow:clip
        - **Title** _text_ `.framer-1yabxa0` — M 70,4205 250×126 · D 481,3059 479×252
          - css: height:auto; position:relative; width:479px; · Phone: width:1px
          - text: “Formal invite to follow” — font(M): Aboreto 35px/42px w400 ls normal #820050 — font(D): Aboreto 70px/84px w400 ls normal #820050
    - **Footer** _frame_ `.framer-5wrwfi` — M 0,4509 390×928 · D 0,3489 1440×900
      - css: display:flex; flex-direction:column; gap:10px; height:100vh; padding:0px; position:relative; width:100%; · Phone: height:110.00000000000001vh; padding:0px 0px 150px 0px
      - **Content** _frame_ `.framer-1ywrvqc` — M 0,4509 390×363 · D 0,3489 1440×444
        - css: display:flex; flex-direction:column; gap:36px; height:min-content; padding:0px; position:relative; width:100%; · Phone: gap:0px; padding:45px 0px 45px 0px
        - **CAR** _image_ `.framer-11krvpj` — M 30,4945 527×353 · D 470,3853 794×541
          - css: aspect-ratio:1.4675694939415538 / 1; height:auto; left:50%; position:absolute; top:310px; width:1030px; z-index:10; · Phone: height:423px; left:calc(50.00000000000002% - 631px / 2); top:430px; width:631px; z-index:9
          - computed(M): position:absolute; top:430px; zIndex:9; transform:matrix(0.834497, 0, 0, 0.834497, 98.7213, -29.0357)
          - asset: `assets/images/clLMX5bth1i8qD0b5VCyPsk9Y.png` (1528×1009, fit fill)
          - fx: in-view: enter {scale:0.13, x:560, y:-100} -> visible [type=spring delay=0 stiffness=34 damping=103 mass=14.1]; exit {scale:0.13, x:560, y:-100}; once=False threshold=0.5
          - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
          - fx on Phone: in-view: enter {scale:0.43, x:340, y:-100} -> visible [type=spring delay=0 stiffness=34 damping=103 mass=14.1]; exit {scale:0.43, x:340, y:-100}; once=False threshold=0.5 | transformTemplate: None
        - **SKY** _image_ `.framer-h8kza7` — M -32,4452 456×986 · D 0,3489 1440×900
          - css: height:100vh; left:0px; position:absolute; right:0px; top:0px; z-index:0; · Phone: height:986px; left:-32px; right:-34px; top:-57px
          - computed(M): position:absolute; top:-57px; zIndex:0
          - asset: `assets/images/RRiUZwMvzreuyDIstbsPzVMHMI.png` (2752×1536, fit fill)
        - **Names + Lanterns 2** _frame_ `.framer-13pkaef` — M 0,4554 390×273 · D 0,3489 1440×444
          - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:122px 0px 122px 0px; position:relative; width:100%; · Phone: padding:63px 0px 63px 0px; z-index:1
          - computed(M): zIndex:1; mixBlendMode:hard-light
          - **Couple's names 4** _component: Couple's names 4_ `.framer-brnp7a-container` — M 0,4617 390×147 · D 0,3611 1440×200
            - css: height:auto; position:relative; width:1px
            - props: Name 2=KANIKA; Name 1=ABHISHEK; Variant=Desktop
            - props by breakpoint: {"Phone": {"variant": "Phone"}}

## Components used (internal layer trees)

### withoutFramerUI — code · `../../framer-source/src/Combined/framerusercontent.com/modules/7wXqoERiHTSMxB25xTrE/XPZJvKN07Zfc55wA6jzA/Combined.js`
- `withoutFramerUI` code override (HOC): injects a <style> hiding `#__framer-badge-container` and the Framer editor bar. Not needed in a rebuild.

### withoutFramerUI1 — code · `../../framer-source/src/fuKaX0xNTpfD20C0tbLCacIHnDkaOiy8nYJMUcwcyJM/framerusercontent.com/modules/lJ4NLrafDPJeOdNpfgy8/XpGTiKIzIbvx4nNLHgmT/Combined.js`
- `withoutFramerUI` code override (HOC): injects a <style> hiding `#__framer-badge-container` and the Framer editor bar. Not needed in a rebuild.

### withoutFramerBadge — code · `../../framer-source/src/Badge/framerusercontent.com/modules/VYwjUw0JbT5Xc6oJafh8/AoLWWVDKeyme3FruyPQ5/Badge.js`
- `withoutFramerBadge` code override: injects CSS hiding the 'Made in Framer' badge. Not needed in a rebuild.

### Smooth Scroll — code · `../../framer-source/src/SmoothScroll_Prod/framerusercontent.com/modules/Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js`
- editable props: Intensity: Number = “10”
- Framer-University 'Smooth Scroll' code component. Instantiates Lenis 1.1.9 (`new Lenis({duration: intensity/10})`, so intensity 10 -> duration 1.0s), drives it with a requestAnimationFrame loop, scrolls to top on mount, stops Lenis when any element has `data-frameruni-stop-scroll` or <html> has overflow:hidden (MutationObserver), adds `data-lenis-prevent` to every element with overflow:auto, and hijacks same-page #anchor links to `lenis.scrollTo(hash, {offset: -scrollMarginTop})`. Injects CSS: `html.lenis{height:auto}`, `.lenis.lenis-smooth{scroll-behavior:auto!important}`, `.lenis.lenis-stopped{overflow:hidden}`. Rebuild: `new Lenis({ duration: 1 })` + rAF loop (or lenis/react).

### Event Card 2 — generated · `../../framer-source/src/fuKaX0xNTpfD20C0tbLCacIHnDkaOiy8nYJMUcwcyJM/framerusercontent.com/modules/ytkLUi3nX1uleOCG07Nn/rmDnmvLDeZTpwJ6Gj21c/jd8hscT2D.js`
- variants: Event Card - Desktop (`i1CWmLJms`), Event Card - Phone (`OjjXtS6kj`), Tablet (`vihYCpOTW`)
- editable props: Event: String = “Mehendi”; Date: String = “Thursday, January 25th ”; Venue: String = “JW Mariott, Mussoorie”; Time: String = “6pm Onwards”
- **(unnamed)** _frame_ `` — M – · D –
  - **Event Card - Desktop ** _frame_ `.framer-fpbor3` — M -93,1199 577×472 · D 235,1665 480×400
    - fx: presence: {opacity:0.001} -> {identity} [type=spring duration=0.4 bounce=0.2 delay=0]
    - **All elements** _frame_ `.framer-1fw1djq` — M -79,1245 548×427 · D 235,1678 480×374
      - **Event card** _frame_ `.framer-hakm1k` — M -79,1245 549×427 · D 235,1678 480×374
        - **Cane border** _image_ `.framer-1szi5xs` — M 31,1245 328×431 · D 328,1678 295×377
          - computed(M): filter:drop-shadow(rgba(0, 0, 0, 0.8) 0px 0px 9px)
          - asset: `assets/images/u1T2HoRQDrS0X21G20MZiFLSCw.png` (612×753, fit fill)
      - **(unnamed)** _frame_ `.framer-1p5b4z3` — M -79,1335 548×309 · D 235,1774 480×219
        - computed(M): position:absolute; top:90px; zIndex:1
        - **Event name** _text_ `.framer-15iiul7` — M 129,1385 133×42 · D 409,1774 133×42
          - text: “Mehendi / Mehendi” — font(M): Aboreto 28px/42px w400 ls normal #820050
        - **(unnamed)** _frame_ `.framer-s8sawt` — M -79,1511 548×84 · D 235,1895 480×98
          - **(unnamed)** _frame_ `.framer-2kj71q` — M -79,1511 548×71 · D 235,1895 480×84
            - **Date and day** _text_ `.framer-18dq1m1` — M -79,1529 548×17 · D 404,1918 142×14
              - text: “Thursday, January 25th  / Thursday, January 25th ” — font(M): Cormorant 17px/17px w400 ls normal #820050 — font(D): Cormorant 14px/14px w400 ls normal #820050
            - **Venue** _text_ `.framer-1us27uv` — M -79,2018 548×17 · D 894,1937 142×14
              - text: “JW Mariott, Mussoorie / JW Mariott, Mussoorie” — font(M): Cormorant 17px/17px w400 ls normal #820050 — font(D): Cormorant 14px/14px w400 ls normal #820050
            - **Time** _text_ `.framer-1dckg77` — M -79,1547 548×17 · D 404,1942 142×14
              - text: “6pm Onwards / 6pm Onwards” — font(M): Cormorant 17px/17px w400 ls normal #820050 — font(D): Cormorant 14px/14px w400 ls normal #820050
          - **Location** _frame_ `.framer-10dqvfl` — M -79,1582 548×13 · D 235,1979 480×14

### Watermark — generated · `../../framer-source/src/KHQgVYK_f/framerusercontent.com/modules/9385S7VAUetG1ggUmXL4/hGAkpfybG30whn3MqLVP/KHQgVYK_f.js`
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-15br9zz` — M 24,507 343×77 · D 991,449 327×73
    - computed(M): borderTopLeftRadius:38.81px
    - fx: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
    - **Missing Piece Logo** _image_ `.framer-1ecq5nh` — M -30,507 446×77 · D 940,449 423×73
      - computed(M): mixBlendMode:exclusion
      - asset: `assets/images/3vpFOuN5tHb2JuYqzoPGPaRcA.png` (1024×1024, fit fill)

### Floating button — generated · `../../framer-source/src/LpQMHSxlP/framerusercontent.com/modules/EKd50zxPNo2T6wjYZo90/9v2Dq260MavxErwySvDN/LpQMHSxlP.js`
- variants: Variant 1 (`PeCAeFQ05`), Buy button - 1999 (`L2SppujR3`)
- editable props: Link: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _text-fragment_ `.framer-149jzij` — M 72,636 246×48 · D 1154,29 246×48
    - computed(M): backgroundColor:rgba(255, 255, 255, 0.73); borderTopLeftRadius:38.81px
    - text: “Buy Now  / INR 3999 / INR 1999” — font(M): Manrope 22px/26.4px w600 ls -0.44px #000000
    - link: {'$ref': 'oYsZVBOnc', '$expr': 'undefined'}
    - **₹ 5999** _text_ `.framer-z9wsth` — M 103,647 91×26 · D 1185,40 91×26
      - text: “Buy Now ” — font(M): Manrope 22px/26.4px w600 ls -0.44px #000000
    - **₹ 5999** _text_ `.framer-1uyt5ek` — M 227,649 71×22 · D 1309,42 71×22
      - text: “INR 3999 / INR 1999” — font(M): Manrope 18px/21.6px w600 ls -0.36px #ffffff

### Couple's names 4 — generated · `../../framer-source/src/fuKaX0xNTpfD20C0tbLCacIHnDkaOiy8nYJMUcwcyJM/framerusercontent.com/modules/BMo7OLBKPyUDUpYcvwd8/VRBSI3s6aiBFUNXtcb1J/waLOL4EMC.js`
- variants: Desktop (`b9ecAEaSN`), Tablet (`Yb3M1rhUi`), Phone (`UoHWHohW0`)
- editable props: Name 1: String = “ABHISHEK”; Name 2: String = “KANIKA”
- uses: sharedStyle
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-1xhwa4g` — M 0,69 390×147 · D 0,127 1440×200
    - **(unnamed)** _frame_ `.framer-1a5s6sj` — M 75,69 240×60 · D 485,127 471×60
      - fx: appear(on load, optimized): {rotate:12, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0]
    - **(unnamed)** _frame_ `.framer-4zwhmh` — M 141,129 108×27 · D 629,197 182×60
      - fx: appear(on load, optimized): {rotate:15, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0]
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “WEDS”
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “WEDS”
    - **(unnamed)** _frame_ `.framer-ymmmce` — M 101,156 189×60 · D 535,267 370×60
      - fx: appear(on load, optimized): {rotate:-10, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0]
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “KANIKA”

### sharedStyle — generated · `../../framer-source/src/fuKaX0xNTpfD20C0tbLCacIHnDkaOiy8nYJMUcwcyJM/framerusercontent.com/modules/WrUaTfgYAWEqAQFdKBNZ/CEK9rjbwcuRuDP2sk32G/IV16t0P77.js`
