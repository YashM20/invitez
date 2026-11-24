# beach — Framer layer tree

Demo: https://www.missingpieceinvites.com/demos/beach · page source: `../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/KIeUFKAL6yh9ASi53v5G/X01Aijf2SvsAWz4D5cel/Ui__iBMEi.js`

Breakpoints: **Tablet** `(min-width: 810px) and (max-width: 1199.98px)` (`.framer-v-17wdq5j`), **Desktop** `(min-width: 1200px)` (`.framer-v-fk1mso`), **Phone** `(max-width: 809.98px)` (`.framer-v-1b6hho4`)

Page height: mobile 14920px · desktop 11768px

Legend: `M`/`D` = measured box on mobile (390w) / desktop (1440w) as `x,y w×h` in document px; `css` = authored Framer CSS (Desktop base → `Phone:` overrides); trivial unnamed wrappers are collapsed. Full data incl. computed styles: `layer-tree.json`.

## Page
- **(unnamed)** _frame_ `.framer-fk1mso` — M 0,0 390×14920 · D 0,0 1440×11768
  - css: background-color:#ffffff; display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:1200px; · Phone: width:390px
  - computed(M): overflow:clip; backgroundColor:rgb(255, 255, 255)
  - **Smooth Scroll** _code-component: Smooth Scroll_ `.framer-1w544xo-container` — M hidden · D hidden
    - css: height:auto; position:relative; width:auto
    - props: Intensity=20
  - **Main ** _frame_ `.framer-h3k3dh` — M 0,0 390×14920 · D 0,0 1440×11768
    - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%
    - computed(M): overflow:clip
    - **Music** _frame_ `.framer-1eymemb` — M 195,620 1×1 · D 720,10 1×1
      - css: display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:10px; width:min-content; z-index:10; · Phone: top:620px
      - computed(M): position:sticky; top:620px; zIndex:10
      - **Add your music file** _code-component: Audio_ `.framer-1sj2lja-container` — M 323,645 41×42 · D 1249,120 1×29
        - css: bottom:-138px; height:29px; position:absolute; right:-530px; width:1px; z-index:10; · Phone: bottom:-65px; height:unset; right:-167px; top:26px; width:39px
        - computed(M): position:absolute; top:26px; zIndex:10; transform:matrix(1.04963, 0, 0, 1.04963, 0, 0)
        - fx: loop: to {scale:1.1} [type=spring duration=1 bounce=0.15 delay=0] repeatType=mirror repeatDelay=0 pauseOffscreen=False
        - props: Player=rgba(255, 50, 153, 0.9); borderRadius=8; bottomLeftRadius=8; bottomRightRadius=8; Font={}; gap=15; isMixedBorderRadius=False; Loop=True; padding=14; paddingBottom=14; paddingLeft=14; paddingPerSide=False; paddingRight=14; paddingTop=14; On Leave=True; Playing=True; Progress=0; Progress=rgb(255, 255, 255); Play/Pause=True; Time=False; Track=False; srcFile=https://framerusercontent.com/assets/q8x7MYVF61gOLfkcxdG7dlXjxw.mp3; Source=Upload; srcUrl=https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3; topLeftRadius=8; topRightRadius=8; Track=rgb(255, 255, 255); volume=100
        - props by breakpoint: {"Phone": {"background": "rgba(253, 58, 153, 0.9)", "borderRadius": 20, "bottomLeftRadius": 20, "bottomRightRadius": 20, "onPlayGlobalPauseOption": "pause", "padding": 10, "paddingBottom": 10, "paddingLeft": 10, "paddingRight": 10, "paddingTop": 10, "srcUrl": "", "topLeftRadius": 20, "topRightRadius
    - **Watermark** _frame_ `.framer-1ay0xmc` — M 0,10 390×1 · D 0,130 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:130px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - **Watermark** _component: Watermark_ `.framer-2lglrk-container` — M 24,492 343×77 · D 991,449 327×73
        - css: height:73px; left:calc(80.16666666666669% - 327px / 2); position:absolute; top:calc(35500% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(52000% - 77px / 2); width:343px
        - computed(M): position:absolute; top:481.5px; zIndex:3; opacity:0.37
    - **Watermark** _frame_ `.framer-1i935ts` — M 0,10 390×1 · D – · hidden on Desktop,Tablet
      - css: bottom:0px; display:flex; flex-direction:row; gap:10px; height:1px; padding:0px; position:sticky; top:10px; width:100%; z-index:10
      - computed(M): position:sticky; top:10px; zIndex:10
      - **Watermark** _component: Watermark_ `.framer-bwqhsi-container` — M 24,652 343×77 · D –
        - css: height:77px; left:calc(50.00000000000002% - 343px / 2); position:absolute; top:calc(68000% - 77px / 2); width:343px; z-index:3
        - computed(M): position:absolute; top:641.5px; zIndex:3; opacity:0.37
    - **Watermark** _frame_ `.framer-zqvahn` — M 0,10 390×1 · D 0,130 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:130px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - **Watermark** _component: Watermark_ `.framer-5nxw90-container` — M 24,345 343×77 · D 167,448 327×73
        - css: height:73px; left:calc(22.91666666666669% - 327px / 2); position:absolute; top:calc(35400% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(37300% - 77px / 2); width:343px
        - computed(M): position:absolute; top:334.5px; zIndex:3; opacity:0.37
    - **Watermark** _frame_ `.framer-10ifvkl` — M 0,10 390×1 · D 0,50 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:50px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - **Watermark** _component: Watermark_ `.framer-1yixqbb-container` — M 24,193 343×77 · D 557,158 327×73
        - css: height:73px; left:calc(50.00000000000002% - 327px / 2); position:absolute; top:calc(14400% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(22100% - 77px / 2); width:343px
        - computed(M): position:absolute; top:182.5px; zIndex:3; opacity:0.37
      - **Trans** _image_ `.framer-dib3ca` — M 0,10 392×850 · D – · hidden on Desktop,Tablet
        - css: aspect-ratio:0.4612676056338028 / 1; height:auto; left:0px; position:absolute; right:-2px; top:0px; z-index:9
        - computed(M): position:absolute; top:0px; zIndex:9
        - asset: `assets/images/CrkrJDdeoM65OHFWoOmjt0Jln9Y.png` (393×852, fit fill)
    - **Watermark** _frame_ `.framer-u70mqc` — M – · D 0,50 1440×1 · hidden on Tablet,Phone
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:50px; width:100%; z-index:10
      - **Watermark** _component: Watermark_ `.framer-zv6g47-container` — M – · D 613,375 215×48
        - css: height:48px; left:calc(50.00000000000002% - 215px / 2); position:absolute; top:calc(34900% - 48px / 2); width:215px; z-index:3
    - **Watermark** _frame_ `.framer-67a3a3` — M 0,10 390×1 · D 0,150 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:150px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - **Watermark** _component: Watermark_ `.framer-18j1zfb-container` — M 24,59 343×77 · D 557,630 327×73
        - css: height:73px; left:calc(50.00000000000002% - 327px / 2); position:absolute; top:calc(51600% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(8700% - 77px / 2); width:343px
        - computed(M): position:absolute; top:48.5px; zIndex:3; opacity:0.37
    - **Buy button stack** _frame_ `.framer-1ou577s` — M 0,620 390×1 · D 0,6 1440×1
      - css: bottom:10px; display:flex; flex-direction:row; gap:10px; height:1px; padding:0px; position:sticky; top:0px; width:100%; z-index:10; · Phone: top:620px
      - computed(M): position:sticky; top:620px; zIndex:10
      - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
      - **Floating button** _component: Floating button_ `.framer-be90xs-container` — M 72,636 246×48 · D 1154,33 246×48
        - css: height:48px; position:absolute; right:40px; top:27px; width:auto; z-index:3; · Phone: left:50%; right:unset; top:16px
        - computed(M): position:absolute; top:16px; zIndex:3; transform:matrix(1, 0, 0, 1, -123, 0)
        - fx: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
        - fx on Phone: in-view: enter {opacity:0} -> visible [type=spring duration=2 bounce=0.2 delay=2]; exit {opacity:0}; once=False threshold=0 | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
        - props: JuLpviV81=IN, 3999, INR
US, 44, USD
CA, 58, CAD
GB, 31, GBP
AU, 59, AUD
NZ, 71, NZD
SG, 54, SGD
AE, 152, AED
SA, 173, SAR
QA, 151, QAR
KW, 13, KWD
BH, 16, BHD
OM, 16, OMR
CH, 34, CHF
DE, 36, EUR
FR, 36, EUR
IT, 36, EUR
ES, 36, EUR
NL, 36, EUR
BE, 36, EUR
AT, 36, EUR
IE, 36, EUR
SE, 414, SEK
NO, 431, NOK
DK, 269, DKK
PL, 155, PLN
CZ, 885, CZK
HU, 14399, HUF
TR, 1719, TRY
JP, 6737, JPY
CN, 281, CNY
HK, 330, HKD
TW, 1459, TWD
MY, 169, MYR
TH, 1519, THB
ID, 749999, IDR
PH, 2799, PHP
ZA, 759, ZAR
KE, 5999, KES
EG, 2399, EGP
BR, 229, BRL
MX, 789, MXN
PK, 11799, PKR
BD, 5099, BDT
LK, 13999, LKR; Link=https://rzp.io/rzp/beach; Variant=Variant 1
        - props by breakpoint: {"Phone": {"transformTemplate": {"$ref": "transformTemplate1", "$expr": "(_,t)=>`translateX(-50%) ${t}`"}}}
    - **Section 1 ** _frame_ `.framer-1o77mkd` — M 0,7 390×7576 · D 0,7 1440×5665
      - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%
      - computed(M): overflow:clip
      - **Structure** _image_ `.framer-1l7w7v7` — M 0,7 390×7576 · D 0,7 1440×5665
        - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%; · Phone: z-index:1
        - computed(M): zIndex:1
        - asset: `assets/images/025XnvK41fOjF7kG0dgCunVNTcc.png` (1347×4645, fit fill, pos center top)
        - **Lanterns** _frame_ `.framer-1527o4y` — M 0,7 390×86 · D – · hidden on Desktop,Tablet
          - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:100%
          - computed(M): mixBlendMode:hard-light
          - **Lantern** _frame_ `.framer-1lef3h8` — M -3,20 42×61 · D –
            - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:35px
            - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
            - fx: appear(on load, optimized): {rotate:15, y:700} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
            - fx: parallax: speed=70% offset=0 adjustPosition=False
          - **Lantern** _frame_ `.framer-kqq1ec` — M 33,37 18×25 · D –
            - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:14px
            - computed(M): transform:matrix(0.978148, -0.207912, 0.207912, 0.978148, 0, 0)
            - fx: appear(on load, optimized): {rotate:-20, y:400} -> {rotate:-12} [type=spring duration=5.2 bounce=0.2 delay=0]
            - fx: parallax: speed=70% offset=0 adjustPosition=False
          - **Lantern** _frame_ `.framer-p6gi8m` — M 335,6 61×87 · D –
            - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:50px
            - computed(M): transform:matrix(0.990268, -0.139173, 0.139173, 0.990268, 0, 0)
            - fx: appear(on load, optimized): {rotate:-20, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
            - fx: parallax: speed=40% offset=0 adjustPosition=False
          - **Lantern** _frame_ `.framer-18aqmhe` — M 303,22 43×57 · D –
            - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:31px
            - computed(M): transform:matrix(0.965926, 0.258819, -0.258819, 0.965926, 0, 0)
            - fx: appear(on load, optimized): {rotate:-20, y:400} -> {rotate:15} [type=spring duration=5.2 bounce=0.2 delay=0]
            - fx: parallax: speed=40% offset=0 adjustPosition=False
          - **(unnamed)** _frame_ `.framer-tybcy4` — M 49,7 260×86 · D –
            - css: display:flex; flex-direction:row; gap:10px; height:86px; padding:0px; position:relative; width:1px
            - computed(M): mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-tcmz7d` — M 149,49 33×46 · D –
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:26px
              - computed(M): transform:matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-cshby8` — M 187,63 21×31 · D –
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:18px
              - computed(M): transform:matrix(0.994522, -0.104528, 0.104528, 0.994522, 0, 0)
              - fx: appear(on load, optimized): {rotate:-12, y:300} -> {rotate:-6} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
        - **Lanterns** _frame_ `.framer-181h95n` — M 0,309 390×172 · D 0,7 1440×172
          - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%
          - **Lanter stack** _frame_ `.framer-1nenmve` — M 0,309 190×172 · D 0,7 740×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px 0px 0px 150px; position:relative; width:1px; · Phone: padding:0px 0px 0px 10px
            - computed(M): mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-vfkfi7` — M 58,350 62×90 · D 145,50 60×87
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:50px; · Phone: width:52px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:300} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-1exvmzo` — M 113,376 27×38 · D 193,36 79×114
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:65px; · Phone: width:22px
              - computed(M): transform:matrix(0.990268, -0.139173, 0.139173, 0.990268, 0, 0)
              - fx: appear(on load, optimized): {rotate:-20, y:500} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=30% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-5qxwfr` — M 137,309 53×172 · D 265,7 475×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-3au4tg` — M 143,307 41×60 · D 482,5 42×61
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:35px
                - computed(M): transform:matrix(0.994522, 0.104528, -0.104528, 0.994522, 0, 0)
                - fx: appear(on load, optimized): {rotate:30, y:300} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=30% offset=0 adjustPosition=False
                - fx on Phone: appear(on load, optimized): {rotate:30, y:300} -> {rotate:6} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=30% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-1aowvb5` — M 10,309 53×172 · D – · hidden on Desktop,Tablet
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-1lrxpux` — M 21,308 30×47 · D –
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:28px
                - computed(M): transform:matrix(0.99863, -0.052336, 0.052336, 0.99863, 0, 0)
                - fx: appear(on load, optimized): {rotate:-20, y:300} -> {rotate:-3} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=30% offset=0 adjustPosition=False
          - **Lanterns** _frame_ `.framer-58zkoi` — M 200,309 190×172 · D 750,7 690×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px 0px 0px 100px; position:relative; width:1px; · Phone: padding:0px 0px 0px 10px
            - computed(M): mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-1xxxmcb` — M 241,349 63×92 · D 845,47 63×92
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px
              - computed(M): transform:matrix(0.992546, -0.121869, 0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:10, y:600} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-ztlnij` — M 207,364 43×62 · D 897,37 76×111
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:64px; · Phone: width:36px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:-20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-ixy2u9` — M 299,309 91×172 · D 967,7 473×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px; · Phone: padding:20px 0px 0px 0px
              - **Lantern** _frame_ `.framer-1onp5u4` — M 322,327 45×66 · D 1149,2 108×158
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:91px; · Phone: width:38px
                - computed(M): transform:matrix(0.992546, -0.121869, 0.121869, 0.992546, 0, 0)
                - fx: appear(on load, optimized): {rotate:30, y:300} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=60% offset=0 adjustPosition=False
        - **Heading + Lanterns** _frame_ `.framer-5qdcmb` — M 0,93 390×216 · D 0,179 1440×200
          - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%
          - **Lanterns** _frame_ `.framer-1mnk3ov` — M 0,93 120×216 · D 0,193 473×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: padding:44px 0px 0px 0px; z-index:1
            - computed(M): zIndex:1; mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-mnbcgh` — M -7,161 86×125 · D -10,187 126×184
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:106px; · Phone: width:72px; z-index:1
              - computed(M): zIndex:1; transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:30, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:20, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-1ilf42n` — M 67,185 52×75 · D 99,222 79×114
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:65px; · Phone: width:43px
              - computed(M): transform:matrix(0.990268, -0.139173, 0.139173, 0.990268, 0, 0)
              - fx: appear(on load, optimized): {rotate:-18, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-11rb6em` — M 115,137 5×172 · D 171,193 302×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px; · Phone: z-index:10
              - computed(M): zIndex:10
              - **Lantern** _frame_ `.framer-rru1lk` — M 101,135 33×46 · D 289,189 67×94
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:26px; z-index:10
                - computed(M): zIndex:10; transform:matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
          - **Couple's names** _component: Names_ `.framer-1xpd67g-container` — M 130,131 120×141 · D 483,179 473×200
            - css: height:auto; position:relative; width:1px
            - props: Name 1=Abhishek; Name 2=Kanika; Variant=Desktop
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
          - **Lanterns** _frame_ `.framer-un4mx2` — M 260,115 130×172 · D 967,193 473×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: padding:0px 0px 0px 10px; z-index:1
            - computed(M): zIndex:1; mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-1mh4jzl` — M 267,232 38×57 · D 962,233 63×92
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:33px; z-index:10
              - computed(M): zIndex:10; transform:matrix(0.994522, 0.104528, -0.104528, 0.994522, 0, 0)
              - fx: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=60% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:6} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=60% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-19ghz7k` — M 294,194 72×98 · D 1008,230 76×98
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:54px
              - computed(M): transform:matrix(0.97437, -0.224951, 0.224951, 0.97437, 0, 0)
              - fx: appear(on load, optimized): {rotate:12, y:300} -> {rotate:17} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:12, y:300} -> {rotate:-13} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=70% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-1jpf92w` — M 357,115 16×172 · D 1073,193 261×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-rmt5tj` — M 347,113 36×52 · D 1172,190 63×92
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:30px
                - computed(M): transform:matrix(0.992546, -0.121869, 0.121869, 0.992546, 0, 0)
                - fx: appear(on load, optimized): {rotate:-10, y:400} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=70% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-e0qo1p` — M 371,258 20×29 · D 1324,187 126×184
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:106px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=50% offset=0 adjustPosition=False
        - **Lanterns** _frame_ `.framer-16nw9o5` — M 0,481 390×176 · D 0,379 1440×218
          - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%
          - **Lantern stack** _frame_ `.framer-1ge0i18` — M 0,481 195×176 · D 0,379 615×218
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: padding:0px 0px 0px 10px; z-index:0
            - computed(M): zIndex:0; mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-2bd9dd` — M 7,601 38×57 · D -5,442 63×92
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:33px
              - computed(M): transform:matrix(0.994522, 0.104528, -0.104528, 0.994522, 0, 0)
              - fx: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=60% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:6} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=60% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-d6h5xr` — M 37,477 120×183 · D 42,439 76×98
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:108px
              - computed(M): transform:matrix(0.997564, -0.0697565, 0.0697565, 0.997564, 0, 0)
              - fx: appear(on load, optimized): {rotate:12, y:300} -> {rotate:17} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:12, y:300} -> {rotate:-4} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=70% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-f9croh` — M 149,628 20×29 · D 96,396 126×184
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:106px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-16ahoal` — M 166,628 20×29 · D 199,372 160×233
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:134px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=50% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-1nl7ukq` — M 185,485 10×172 · D 346,402 269×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-1wsspiy` — M 162,483 36×52 · D 557,399 63×92
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:30px
                - computed(M): transform:matrix(0.992546, -0.121869, 0.121869, 0.992546, 0, 0)
                - fx: appear(on load, optimized): {rotate:-10, y:500} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=70% offset=0 adjustPosition=False
          - **Lantern stack** _frame_ `.framer-vbm6yf` — M 205,483 185×172 · D 625,402 815×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px 0px 0px 200px; position:relative; width:1px; · Phone: padding:0px
            - computed(M): mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-13uyx2z` — M 198,506 86×125 · D 817,419 94×137
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:79px; · Phone: width:72px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:30, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:20, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-1b3e378` — M 272,531 52×75 · D 899,449 55×79
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:45px; · Phone: width:43px
              - computed(M): transform:matrix(0.990268, -0.139173, 0.139173, 0.990268, 0, 0)
              - fx: appear(on load, optimized): {rotate:-18, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:-18, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=52% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-1tolc2y` — M 320,483 70×172 · D 949,402 491×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-ojwosp` — M 286,481 23×32 · D 1054,398 67×94
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:18px
                - computed(M): transform:matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-1sded4h` — M 313,481 33×46 · D 1117,398 67×94
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:26px
                - computed(M): transform:matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-1kqsml8` — M 351,482 36×55 · D 1184,400 99×153
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:91px; · Phone: width:33px
                - computed(M): transform:matrix(0.99863, 0.052336, -0.052336, 0.99863, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:3} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-1yt2fns` — M 391,480 35×47 · D 1282,398 52×71
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:39px; · Phone: width:26px
                - computed(M): transform:matrix(0.97437, -0.224951, 0.224951, 0.97437, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:-13} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
        - **Lanterns** _frame_ `.framer-18cahs4` — M 0,657 390×172 · D 0,597 1440×343
          - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%
          - **Lantern stack** _frame_ `.framer-h9krfb` — M 0,657 195×172 · D 0,597 715×343
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: padding:0px 0px 0px 10px; z-index:0
            - computed(M): zIndex:0; mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-12tblkl` — M 8,800 20×29 · D -20,585 251×366
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:211px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0); mixBlendMode:hard-light
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=55% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-pfns4j` — M 24,773 38×57 · D 206,722 63×92
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:33px
              - computed(M): transform:matrix(0.994522, 0.104528, -0.104528, 0.994522, 0, 0)
              - fx: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=60% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:6} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=60% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-1jjf9gj` — M 48,707 95×128 · D 253,719 76×98
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:71px
              - computed(M): transform:matrix(0.97437, -0.224951, 0.224951, 0.97437, 0, 0)
              - fx: appear(on load, optimized): {rotate:12, y:300} -> {rotate:17} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=47% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:12, y:300} -> {rotate:-13} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=47% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-gwpmky` — M 129,800 20×29 · D 307,676 126×184
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:106px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=50% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-1lrq4g0` — M 148,657 47×172 · D 423,682 292×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px 0px 0px 30px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-1jbu6wx` — M 174,655 44×64 · D 448,679 63×92
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:37px
                - computed(M): transform:matrix(0.992546, -0.121869, 0.121869, 0.992546, 0, 0)
                - fx: appear(on load, optimized): {rotate:-10, y:400} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=70% offset=0 adjustPosition=False
                - fx on Phone: appear(on load, optimized): {rotate:-10, y:400} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=50% offset=0 adjustPosition=False
          - **Lantern stack** _frame_ `.framer-t6kl4i` — M 205,657 185×172 · D 725,682 715×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: 
            - computed(M): mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-1ptnhif` — M 200,701 57×83 · D 717,700 94×137
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:79px; · Phone: width:48px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0); mixBlendMode:hard-light
              - fx: appear(on load, optimized): {rotate:30, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:20, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=55% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-yq80fp` — M 248,705 52×75 · D 799,729 55×79
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:45px; · Phone: width:43px
              - computed(M): transform:matrix(0.990268, -0.139173, 0.139173, 0.990268, 0, 0)
              - fx: appear(on load, optimized): {rotate:-18, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-14xmmbq` — M 296,657 94×172 · D 849,682 591×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-1t2n5dq` — M 242,654 35×48 · D 951,678 67×94
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:27px
                - computed(M): transform:matrix(0.981627, 0.190809, -0.190809, 0.981627, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:-10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=70% offset=0 adjustPosition=False
                - fx on Phone: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:11} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=60% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-zzedio` — M 279,655 33×46 · D 1014,678 67×94
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:26px
                - computed(M): transform:matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-aiq0au` — M 315,654 93×144 · D 1081,680 94×146
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:87px; · Phone: width:86px
                - computed(M): transform:matrix(0.99863, 0.052336, -0.052336, 0.99863, 0, 0); mixBlendMode:hard-light
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:3} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=50% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-bz75g5` — M 410,654 35×47 · D 1156,669 200×270
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:149px; · Phone: width:26px
                - computed(M): transform:matrix(0.97437, -0.224951, 0.224951, 0.97437, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:-13} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=45% offset=0 adjustPosition=False
        - **Lanterns** _frame_ `.framer-1nzwtac` — M 0,829 390×172 · D 0,940 1440×218
          - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%
          - **Lantern stack** _frame_ `.framer-1nhccic` — M 0,829 195×172 · D 0,940 715×218
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: padding:0px 0px 0px 10px; z-index:0
            - computed(M): zIndex:0; mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-xl4co5` — M 7,945 38×57 · D -5,1003 63×92
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:33px
              - computed(M): transform:matrix(0.994522, 0.104528, -0.104528, 0.994522, 0, 0)
              - fx: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:6} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=65% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-24aahw` — M 41,972 20×29 · D 43,957 126×184
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:106px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-wgqb7t` — M 58,972 20×29 · D 146,933 160×233
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:134px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0); mixBlendMode:hard-light
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-emwsk3` — M 68,908 72×98 · D 282,1000 76×98
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:54px
              - computed(M): transform:matrix(0.97437, -0.224951, 0.224951, 0.97437, 0, 0)
              - fx: appear(on load, optimized): {rotate:12, y:300} -> {rotate:17} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=55% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:12, y:300} -> {rotate:-13} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=55% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-1xq2l3b` — M 131,829 64×172 · D 346,963 369×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-epshev` — M 152,828 23×33 · D 499,960 63×92
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:19px
                - computed(M): transform:matrix(0.992546, -0.121869, 0.121869, 0.992546, 0, 0); mixBlendMode:hard-light
                - fx: appear(on load, optimized): {rotate:-10, y:400} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=58% offset=0 adjustPosition=False
          - **Lantern stack** _frame_ `.framer-1o2lcwc` — M 205,829 185×172 · D 725,963 715×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: 
            - computed(M): mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-57zt4m` — M 198,852 86×125 · D 717,980 94×137
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:79px; · Phone: width:72px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:30, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:20, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-44zh68` — M 272,877 52×75 · D 799,1009 55×79
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:45px; · Phone: width:43px
              - computed(M): transform:matrix(0.990268, -0.139173, 0.139173, 0.990268, 0, 0)
              - fx: appear(on load, optimized): {rotate:-18, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-obd5pl` — M 320,829 70×172 · D 849,963 591×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-1uwpl40` — M 262,824 79×110 · D 1004,959 67×94
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:62px
                - computed(M): transform:matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=55% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-oi609t` — M 339,827 33×46 · D 1067,959 67×94
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:26px
                - computed(M): transform:matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-1gftadf` — M 375,827 33×46 · D 1125,956 115×162
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:91px; · Phone: width:26px
                - computed(M): transform:matrix(0.984808, -0.173648, 0.173648, 0.984808, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:-10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=65% offset=0 adjustPosition=False
                - fx on Tablet: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:8} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=65% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-1k8kgev` — M 410,826 35×47 · D 1232,959 52×71
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:39px; · Phone: width:26px
                - computed(M): transform:matrix(0.97437, -0.224951, 0.224951, 0.97437, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:-13} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
        - **Lanterns** _frame_ `.framer-a37n5q` — M 0,1001 390×172 · D 0,1158 1440×172
          - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%
          - **Lantern stack** _frame_ `.framer-15kcpv9` — M 0,1001 225×172 · D 0,1158 715×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: padding:0px 70px 0px 0px; z-index:0
            - computed(M): zIndex:0; mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-uqu5i` — M -3,1117 38×57 · D -5,1198 63×92
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:33px
              - computed(M): transform:matrix(0.994522, 0.104528, -0.104528, 0.994522, 0, 0)
              - fx: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=65% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:6} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=70% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-y97of3` — M 31,1144 20×29 · D 43,1152 126×184
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:106px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-7369wi` — M 48,1144 20×29 · D 155,1212 44×64
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:37px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=60% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:20, y:200} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=70% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-16fteao` — M 67,1001 57×172 · D 196,1158 466×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-f5d0kw` — M 78,999 36×52 · D 397,1155 63×92
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:30px
                - computed(M): transform:matrix(0.992546, -0.121869, 0.121869, 0.992546, 0, 0)
                - fx: appear(on load, optimized): {rotate:-10, y:400} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=44% offset=0 adjustPosition=False
                - fx on Phone: appear(on load, optimized): {rotate:-10, y:400} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=58% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-19xs0jb` — M 119,1119 42×56 · D 651,1195 76×98
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:31px
              - computed(M): transform:matrix(0.97437, -0.224951, 0.224951, 0.97437, 0, 0)
              - fx: appear(on load, optimized): {rotate:12, y:300} -> {rotate:17} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=48% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:12, y:300} -> {rotate:-13} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=60% offset=0 adjustPosition=False
          - **Lantern stack** _frame_ `.framer-19vir6r` — M 235,1001 155×172 · D 725,1158 715×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: 
            - computed(M): mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-149km83` — M 228,997 86×125 · D 717,1154 94×137
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:79px; · Phone: width:72px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:30, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:20, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-o2jphp` — M 302,998 52×75 · D 799,1155 55×79
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:45px; · Phone: width:43px
              - computed(M): transform:matrix(0.990268, -0.139173, 0.139173, 0.990268, 0, 0)
              - fx: appear(on load, optimized): {rotate:-18, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-3x1dme` — M 350,1001 40×172 · D 849,1158 591×172
              - css: display:flex; flex-direction:row; gap:46px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-1e0v86d` — M 224,998 37×48 · D 958,1152 75×97
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:26px
                - computed(M): transform:matrix(0.961262, -0.275637, 0.275637, 0.961262, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:-16} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=57% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-1ppkt5m` — M 154,999 33×46 · D 1060,1154 67×94
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:26px
                - computed(M): transform:matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-6u8vc5` — M 271,984 270×373 · D 1160,1155 39×49
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:26px; · Phone: width:209px
                - computed(M): transform:matrix(0.981627, 0.190809, -0.190809, 0.981627, 0, 0); mixBlendMode:hard-light
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:21} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
                - fx on Phone: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:11} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=70% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-gp6nna` — M 554,999 30×45 · D 1232,1154 95×141
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:82px; · Phone: width:26px
                - computed(M): transform:matrix(0.994522, 0.104528, -0.104528, 0.994522, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:6} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=65% offset=0 adjustPosition=False
        - **Invite** _frame_ `.framer-soz2rw` — M 0,1173 390×1601 · D 0,1330 1440×1877
          - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:349px 0px 100px 0px; position:relative; width:100%; · Phone: padding:580px 0px 0px 0px
          - computed(M): overflow:clip
          - **Mantra** _component: Mantra 2_ `.framer-1jgq4zx-container` — M 133,1753 124×23 · D 658,1679 124×23
            - css: height:auto; position:relative; width:124px
            - props: Mantra=ॐ श्री गणेशाय नम
          - **Ganesha ji** _image_ `.framer-lnkbme` — M 128,1785 134×134 · D 637,1712 166×166
            - css: aspect-ratio:1 / 1; height:auto; position:relative; width:166px; · Phone: width:134px
            - asset: `assets/images/Vds0dp5DxZQ4Ua7F5vNHd4ZcoRc.png` (1024×1024, fit fill)
          - **Family names 2** _component: Family names 2_ `.framer-1mzesej-container` — M 0,1929 390×206 · D 0,1888 1440×256
            - css: height:auto; position:relative; width:100%
            - props: Blessing of=With the heavenly blessings of ; Grandparents=Smt. Lata Devi & Sm. Kamal Kapoor; Parents=Mrs. Reena & Mr. Rajiv Kapoor; Variant=Desktop + tablet
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
          - **Middle text** _frame_ `.framer-mmy1ly` — M 0,2145 390×163 · D 0,2154 1440×116
            - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%; · Phone: height:163px
            - computed(M): overflow:clip
            - **INVITE** _text_ `.framer-1smt1dp` — M 66,2169 258×116 · D 559,2154 323×116
              - css: height:116px; position:relative; width:auto
              - text: “INVITE” — font(M): Cormorant Infant 80px/96px w400 ls normal #e6d2ff — font(D): Cormorant Infant 100px/70px w400 ls normal #e6d2ff
          - **You to join us...** _text_ `.framer-16l78wg` — M -27,2318 445×20 · D 498,2280 445×30
            - css: height:auto; position:relative; width:445px
            - text: “You to join us in the wedding celebrations of” — font(M): Cormorant Upright 20px/20px w400 ls -1px #e6d2ff — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #e6d2ff
          - **Couple's names 2** _component: Couple's names 2_ `.framer-l3q2bc-container` — M 0,2348 390×235 · D 0,2320 1440×568
            - css: height:auto; position:relative; width:100%
            - props: Name 2=Kanika; Name 1=Abhishek; Variant=Desktop + tablet
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
          - **Family names 2** _component: Parent's names_ `.framer-b011za-container` — M 0,2593 390×180 · D 0,2897 1440×210
            - css: height:auto; position:relative; width:100%
            - props: Relation=Daughter of; Parents=Mrs. Shalini & Mr. Aakash Mittal,; Variant=Desktop + tablet
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
        - **Events** _frame_ `.framer-1dpodjr` — M 0,2773 390×3665 · D 0,3207 1440×1697
          - css: display:flex; flex-direction:row; gap:70px 10px; height:min-content; padding:0px; position:relative; width:100%; · Phone: gap:95px 10px; z-index:2
          - computed(M): zIndex:2
          - **Event Card** _component: Event Card_ `.framer-i9ivhl-container` — M -93,2773 577×595 · D 235,3207 480×519
            - css: height:519px; position:relative; width:480px; · Phone: height:auto; width:577px
            - props: Event=Mehendi; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Variant=Event Card - Desktop
            - props by breakpoint: {"Tablet": {"variant": "Tablet"}, "Phone": {"variant": "Event Card - Phone"}}
          - **Event Card** _component: Event Card_ `.framer-jo5al-container` — M -45,3463 480×519 · D 725,3207 480×519
            - css: height:519px; position:relative; width:480px
            - props: Event=Haldi; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Variant=Event Card - Desktop; Image=assets/images/OAlIzV1uu4EeCKNBuX4cLuLn8Y.png
          - **Event Card** _component: Event Card_ `.framer-1ashpf7-container` — M -45,4077 480×519 · D 235,3796 480×519
            - css: height:519px; position:relative; width:480px
            - props: Event=Cocktail; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=JW Mariott, Mussoorie; Variant=Event Card - Desktop; Image=assets/images/jxOPDatjtvJcg2C0syqwr1WsHs.png
          - **Event Card** _component: Event Card_ `.framer-z864jw-container` — M -45,4691 480×519 · D 725,3796 480×519
            - css: height:519px; position:relative; width:480px
            - props: Event=Pre-wedding; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Variant=Event Card - Desktop; Image=assets/images/5Y33OmbtexJusMZ1fuDscjVQE.png
          - **Event Card** _component: Event Card_ `.framer-1scpwjf-container` — M -45,5305 480×519 · D 235,4385 480×519
            - css: height:519px; position:relative; width:480px
            - props: Event=Shaadi; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Variant=Event Card - Desktop; Image=assets/images/CQsVmcAHAC441rJAPrhg4DpJavM.png
          - **Event Card** _component: Event Card_ `.framer-1trktmn-container` — M -45,5919 480×519 · D 725,4385 480×519
            - css: height:519px; position:relative; width:480px
            - props: Event=Reception; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Variant=Event Card - Desktop; Image=assets/images/MxqBet0Uv03GGWcbtvsTlDhkVA.png
        - **CTA 1 - Location** _frame_ `.framer-1pq6k4f` — M 0,6438 390×1145 · D 0,4904 1440×768
          - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px; position:relative; width:100%; · Phone: padding:100px 0px 100px 0px; z-index:2
          - computed(M): zIndex:2; overflow:clip
          - **Google Maps link** _component: See the route_ `.framer-1chnrg6-container` — M -247,6538 884×945 · D 361,4904 718×768
            - css: height:768px; position:relative; width:718px; · Phone: height:945px; width:884px
            - props: Location=missingpiecedesign.com; Variant=Desktop
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
    - **Section 2** _frame_ `.framer-mcncn0` — M 0,7583 390×2742 · D 0,5672 1440×2912
      - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%; · Phone: height:2742px; z-index:0
      - computed(M): zIndex:0; overflow:clip
      - **Structure** _frame_ `.framer-8hkxmq` — M 0,7583 390×947 · D 0,5672 1440×1039
        - css: display:flex; flex-direction:column; gap:10px; height:1039px; padding:0px; position:relative; width:100%; z-index:2; · Phone: height:min-content
        - computed(M): zIndex:2; overflow:clip
        - **Window display** _image_ `.framer-j469uk` — M 0,7583 390×947 · D 0,5672 1440×1039
          - css: display:flex; flex-direction:column; gap:10px; height:1px; padding:0px; position:relative; width:100%; z-index:2; · Phone: height:947px
          - computed(M): zIndex:2
          - asset: `assets/images/zdJmJrsp5OBNRteqcnlfZQErSoM.png` (1349×1158, fit stretch, pos center center)
          - **Meet the bride & groom** _frame_ `.framer-19mwe5u` — M 0,7583 390×246 · D 0,5672 1440×395
            - css: display:flex; flex-direction:column; gap:58px; height:min-content; padding:220px 0px 0px 0px; position:relative; width:100%; z-index:10; · Phone: gap:48px; padding:97px 0px 0px 0px
            - computed(M): zIndex:10
            - **(unnamed)** _frame_ `.framer-wu4y1k` — M 0,7680 390×8 · D 0,5892 1440×12
              - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%
              - **MEET THE** _text_ `.framer-1l7je5z` — M 147,7680 97×8 · D 647,5892 145×12
                - css: height:auto; position:relative; width:auto
                - text: “ MEET THE” — font(M): Cormorant Upright 20px/8.02px w400 ls normal #eeff08 — font(D): Cormorant Upright 30px/12.03px w400 ls normal #eeff08
            - **(unnamed)** _frame_ `.framer-1vf2ypn` — M 0,7736 390×93 · D 0,5962 1440×105
              - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%
              - **Bride** _text_ `.framer-ty9b7h` — M 114,7736 162×24 · D 619,5962 202×30
                - css: height:auto; position:relative; width:auto
                - text: “Bride” — font(M): Cormorant Upright 80px/24.08px w400 ls normal #eb3db9 — font(D): Cormorant Upright 100px/30.1px w400 ls normal #eb3db9
              - **&** _text_ `.framer-227ph5` — M 139,7760 113×45 · D 664,5992 113×45
                - css: height:auto; position:relative; width:auto
                - text: “&” — font(M): Cormorant Upright 150px/45.15px w400 ls normal #ffc581
              - **Groom** _text_ `.framer-13cidqf` — M 90,7805 209×24 · D 589,6037 261×30
                - css: height:auto; position:relative; width:auto
                - text: “Groom” — font(M): Cormorant Upright 80px/24.08px w400 ls normal #ff1100 — font(D): Cormorant Upright 100px/30.1px w400 ls normal #ff1100
      - **The wall** _image_ `.framer-7j5y1` — M 0,8530 390×1795 · D 0,6711 1440×1873
        - css: display:flex; flex-direction:column; gap:0px; height:1873px; padding:0px 0px 200px 0px; position:relative; width:100%; z-index:0; · Phone: height:1795px
        - computed(M): zIndex:0; overflow:clip
        - asset: `assets/images/vmiHxRiVTiLBELBYKuhh4QTUn4.png` (1349×2021, fit fill)
        - **Pattern image** _image_ `.framer-7j6exv` — M 0,8530 390×1795 · D 0,6711 1440×1873
          - css: display:flex; flex-direction:column; gap:67px; height:100%; left:calc(50.00000000000002% - 100% / 2); padding:170px 300px 170px 300px; position:absolute; top:0px; width:100%; z-index:0; · Phone: padding:170px 40px 170px 40px
          - computed(M): position:absolute; top:0px; zIndex:0; opacity:0.52
          - asset: `assets/images/trrcGmnZNE98GqZNMGRxrszIfs.png` (1349×2024, fit fill)
        - **Message** _frame_ `.framer-hx7037` — M 0,8530 390×614 · D 0,6711 1440×612
          - css: display:flex; flex-direction:column; gap:67px; height:min-content; padding:128px 300px 95px 300px; position:relative; width:100%; z-index:2; · Phone: padding:86px 40px 73px 40px
          - computed(M): zIndex:2
          - **Content** _frame_ `.framer-1y4zloi` — M 40,8616 310×455 · D 300,6839 840×389
            - css: display:flex; flex-direction:column; gap:52px; height:min-content; padding:0px; position:relative; width:100%; z-index:1
            - computed(M): zIndex:1; mixBlendMode:multiply
            - **Title** _text_ `.framer-7vv9` — M 40,8616 310×106 · D 300,6839 840×40
              - css: height:auto; position:relative; width:100%
              - text: “A message from the couple” — font(M): Cormorant Upright 53px/53.053px w400 ls normal #ffffff — font(D): Cormorant Upright 40px/40.04px w400 ls normal #ffffff
            - **Message** _component: Message_ `.framer-1l5m5td-container` — M 40,8774 310×297 · D 300,6931 840×297
              - css: height:297px; position:relative; width:100%
              - props: Message=We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and has touched us both deeply. We would like to take this opportunity to thank everyone most sincerely for their kindness.We are looking forward to see you at the wedding.; Variant=Desktop + tablet
              - props by breakpoint: {"Phone": {"variant": "Phone"}}
        - **Slideshow** _code-component: Slideshow_ `.framer-1h12l0p-container` — M 0,9144 390×528 · D 0,7323 1440×588
          - css: height:588px; position:relative; width:100%; z-index:4; · Phone: height:528px
          - computed(M): zIndex:4
          - props: Align=center; Arrows={"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 10, "arrowPadding": 20, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight":…; Auto Play=True; Radius=0; Direction=left; Draggable=True; Effects={"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}; Clipping={"fadeAlpha": 0, "fadeContent": false, "fadeInset": 0, "fadeWidth": 25, "overflow": false}; Gap=10; Interval=3; Items=3; Padding=47; paddingBottom=47; paddingLeft=47; paddingPerSide=False; paddingRight=47; paddingTop=47; Dots={"dotsActiveOpacity": 1, "dotsBackground": "rgba(0, 0, 0, 0.2)", "dotsBlur": 0, "dotsFill": "rgb(255, 255, 255)", "dotsGap": 10, "dotsInset"…; Content=[{"$expr": "_jsx(Image1,{background:{alt:\"\",fit:\"fill\",intrinsicHeight:671.5,intrinsicWidth:540,pixelHeight:1343,pixelWidth:1080,sizes:\…; Curre
          - props by breakpoint: {"Tablet": {"arrowOptions": {"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 10, "arrowPadding": 20, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight": 0, "arrowPaddingTop": 0, "arrowPosition": "auto", "arrowRadius": 40, "arrowShouldFadeIn": false, "arrowShouldSpace": true, "arrowSi
        - **CTA 2 - WhatsApp** _frame_ `.framer-32m5b0` — M 0,9672 390×651 · D 0,7911 1440×606
          - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:50px 0px 0px 0px; position:relative; width:100%; z-index:3; · Phone: padding:95px 0px 0px 0px; z-index:1
          - computed(M): zIndex:1; overflow:clip
          - **WhatsApp link** _component: WhatsApp link_ `.framer-e1siha-container` — M -83,9767 556×556 · D 442,7961 556×556
            - css: height:556px; position:relative; width:556px
            - props: WhatsApp=https://wa.me/91XXXXXXXXXX
    - **Section 3** _image_ `.framer-1geqs7m` — M 0,10325 390×2626 · D 0,8584 1440×1502
      - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:200px 0px 0px 0px; position:relative; width:100%; · Phone: padding:150px 0px 0px 0px
      - computed(M): overflow:clip
      - asset: `assets/images/oF4EOl0T8L2z0USZyrooFg4yvUo.png` (1344×1784, fit fill)
      - **Things to know - Title** _frame_ `.framer-10inctg` — M 0,10475 390×294 · D 0,8784 1440×368
        - css: display:flex; flex-direction:column; gap:33px; height:368px; padding:0px; position:relative; width:100%; · Phone: gap:0px; height:min-content; padding:0px 40px 0px 40px; z-index:2
        - computed(M): zIndex:2
        - **Thing to know** _text_ `.framer-rys95o` — M 40,10475 310×153 · D 432,8728 576×224
          - css: height:224px; position:relative; width:100%; · Phone: height:153px
          - text: “Things to know” — font(M): Cormorant Infant 60px/66px w400 ls normal #e6d2ff — font(D): Cormorant Infant 100px/110px w400 ls normal #e6d2ff
        - **Message** _text_ `.framer-a368c8` — M 40,10628 310×141 · D 295,8985 850×224
          - css: height:224px; position:relative; width:100%; · Phone: height:141px
          - text: “To help you feel at ease and enjoy every moment of the celebrations, we’ve gathered a few thoughtful details we’d love for you to know before the big day.” — font(M): Cormorant Infant 20px/22px w400 ls normal #e6d2ff — font(D): Cormorant Infant 30px/33px w400 ls normal #e6d2ff
      - **Information** _frame_ `.framer-15parsr` — M 0,10779 390×817 · D 0,9162 1440×141
        - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%; · Phone: flex-direction:column; gap:204px; height:817px; padding:80px 0px 0px 0px; z-index:2
        - computed(M): zIndex:2
        - **Thing to know - Info** _component: Thing to know - Info_ `.framer-s59d5m-container` — M 79,10859 233×141 · D 239,9162 233×141
          - css: height:141px; position:relative; width:233px
          - props: Info=While posting photos on social media please use the hashtag - #BadriKiDulhania; Title=Hashtag; Icon=assets/images/v9jhccrgysVwRTdG4f3mxuVOOz0.png; Variant=Desktop
          - props by breakpoint: {"Phone": {"variant": "Phone"}}
        - **Thing to know - Info** _component: Thing to know - Info_ `.framer-vukjz9-container` — M 79,11204 233×141 · D 482,9162 233×141
          - css: height:141px; position:relative; width:233px
          - props: Info=It will be mostly cloudy with temperature reaching up to 22 degrees at the venue; Title=Weather; Icon=assets/images/9dYO8hkwMMVI342dnInQ8krMc.png; Variant=Desktop
          - props by breakpoint: {"Phone": {"variant": "Phone"}}
        - **Thing to know - Info** _component: Thing to know - Info_ `.framer-16b1qvq-container` — M 79,11549 233×141 · D 725,9162 233×141
          - css: height:141px; position:relative; width:233px
          - props: Info=We recommend the nearby lodge called VEGA near the venue for the staff members; Title=Staff; Icon=assets/images/wZIvJqhyfz1r9yBcRoELP1gcVOY.png; Variant=Desktop
          - props by breakpoint: {"Phone": {"variant": "Phone"}}
        - **Thing to know - Info** _component: Thing to know - Info_ `.framer-1xntj7o-container` — M 79,11894 233×141 · D 968,9162 233×141
          - css: height:141px; position:relative; width:233px
          - props: Info=Valet parking for all our guests will be available at the venue; Title=Parking; Icon=assets/images/JMNW65TcFnbnqk7tvvcKTE1FFY.png; Variant=Desktop
          - props by breakpoint: {"Phone": {"variant": "Phone"}}
      - **Moon** _frame_ `.framer-8835bj` — M 0,11606 390×1345 · D 0,9313 1440×773
        - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:150px 0px 100px 0px; position:relative; width:100%; · Phone: height:1345px; padding:670px 0px 100px 0px; z-index:2
        - computed(M): zIndex:2; overflow:clip
        - **Moon** _component: Moon_ `.framer-1q6mpkp-container` — M -182,12276 755×789 · D 470,9463 500×523
          - css: height:523px; position:relative; width:500px; · Phone: height:789px; width:755px
          - props: Instagram=https://missingpiecedesign.com; Variant=Desktop
          - props by breakpoint: {"Phone": {"variant": "Phone"}}
    - **Section 4** _frame_ `.framer-oj7igs` — M 0,12951 390×1969 · D 0,10086 1440×1682
      - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%
      - **Window display** _image_ `.framer-1gjejan` — M 0,12951 390×941 · D 0,10086 1440×1079
        - css: display:flex; flex-direction:column; gap:10px; height:1079px; padding:0px; position:relative; width:100%; · Phone: height:941px
        - asset: `assets/images/2y7rmnnLSdctDsA2mtHKFgfu8.png` (1349×1160, fit stretch, pos center center)
        - **Meet the bride & groom** _frame_ `.framer-1i3wpa0` — M 0,12951 390×206 · D 0,10086 1440×422
          - css: display:flex; flex-direction:column; gap:58px; height:min-content; padding:317px 0px 0px 0px; position:relative; width:100%; z-index:10; · Phone: gap:48px; padding:140px 0px 0px 0px
          - computed(M): zIndex:10
          - **Couple's names 3** _component: Couple's name_ `.framer-t6m9km-container` — M 0,13091 390×66 · D 0,10403 1440×105
            - css: height:auto; position:relative; width:100%
            - props: and=&; Name 2=Kanika; Name 1=Abhishek; Variant=Desktop
            - props by breakpoint: {"Tablet": {"variant": "Phone"}, "Phone": {"variant": "Phone"}}
      - **Footer** _image_ `.framer-12cij77` — M 0,13892 390×1028 · D 0,11165 1440×603
        - css: display:flex; flex-direction:column; gap:0px; height:603px; padding:0px 0px 200px 0px; position:relative; width:100%; · Phone: height:1028px
        - computed(M): overflow:clip
        - asset: `assets/images/RttAsgUe3QcIagbPWF96SYxFYE.png` (1336×624, fit fill)
        - **Content** _frame_ `.framer-cs24ey` — M 0,13892 390×469 · D 0,11165 1440×533
          - css: display:flex; flex-direction:column; gap:67px; height:min-content; padding:232px 300px 95px 300px; position:relative; width:100%; z-index:2; · Phone: padding:86px 40px 73px 40px
          - computed(M): zIndex:2
          - **(unnamed)** _frame_ `.framer-8y6qfd` — M 40,13978 310×310 · D 300,11397 840×206
            - css: display:flex; flex-direction:column; gap:39px; height:min-content; padding:0px; position:relative; width:100%; z-index:1
            - computed(M): zIndex:1; mixBlendMode:multiply
            - **Heading + Timer** _frame_ `.framer-1k1u1kh` — M 40,13978 310×181 · D 300,11397 840×77
              - css: display:flex; flex-direction:column; gap:3px; height:min-content; padding:0px; position:relative; width:100%; · Phone: gap:41px
              - **Title** _text_ `.framer-4vcfwh` — M 40,13978 310×106 · D 300,11397 840×40
                - css: height:auto; position:relative; width:100%
                - text: “The countdown begins” — font(M): Cormorant Upright 53px/53.053px w400 ls normal #ffffff — font(D): Cormorant Upright 40px/40.04px w400 ls normal #ffffff
              - **Countdown** _code-component: Countdown_ `.framer-6329rn-container` — M 118,14125 155×34 · D 643,11440 155×34
                - css: height:auto; position:relative; width:auto
                - props: color=rgb(255, 255, 255); Date=2026-03-10T00:00:00.000Z; Style={"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "…; font={"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "34px", "fontStyle": "normal", "fontWeight": 5…; Label=rgb(255, 255, 255); UTC=0
            - **Family message** _component: Family message_ `.framer-10x2xte-container` — M 40,14198 310×34 · D 511,11513 418×34
              - css: height:34px; position:relative; width:418px; · Phone: width:100%
              - props: Message=Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. 
            - **(unnamed)** _frame_ `.framer-17v2pv1` — M 40,14271 310×17 · D 300,11586 840×17
              - css: display:flex; flex-direction:row; gap:44px; height:min-content; padding:0px; position:relative; width:100%
              - computed(M): overflow:clip
              - **Copyright** _text_ `.framer-1l73wg8` — M 140,14271 110×17 · D 665,11586 110×17
                - css: height:auto; position:relative; width:auto
                - text: “© Missing Piece 2025” — font(M): Cormorant Upright 14px/16.8px w400 ls normal #ffffff

## Components used (internal layer trees)

### Parent's names — generated · `../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/0YusnLNK8yW1kU0meLQx/4jYUOp9fYWREoXNXs4d6/JP1lk4ZGx.js`
- variants: Desktop + tablet (`z089AuR5l`), Phone (`wor1YeEME`)
- editable props: Relation: String = “Daughter of”; Parents: String = “Mrs. Reena & Mr. Kamal Mittal,”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + tablet** _frame_ `.framer-1ga6uwi` — M 0,2593 390×180 · D 0,2897 1440×210
    - computed(M): overflow:clip
    - **(unnamed)** _frame_ `.framer-ueptxf` — M 0,2625 390×50 · D 0,2929 1440×70
      - **Daughter of...** _text_ `.framer-1msl1i3` — M 0,2625 390×20 · D 0,2929 1440×30
        - text: “Daughter of / Daughter of” — font(M): Cormorant Upright 20px/20px w400 ls -1px #e6d2ff — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #e6d2ff
      - **Names** _text_ `.framer-1ojbndv` — M 0,2655 390×20 · D 0,2969 1440×30
        - text: “Mrs. Reena & Mr. Kamal Mittal, / Mrs. Reena & Mr. Kamal Mittal,” — font(M): Cormorant Upright 20px/20px w400 ls -1px #e6d2ff — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #e6d2ff
    - **You to join us in the wedding celebrations of** _text_ `.framer-1190sm8` — M 0,2721 390×20 · D 0,3045 1440×30
      - text: “On the following events / On the following events” — font(M): Cormorant Upright 20px/20px w400 ls -1px #e6d2ff — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #e6d2ff

### Couple's name — generated · `../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/45dz4q5Nd1mJquaYHhDO/0dJytacUr8nl0DkWVgqh/fTpkHQ_TJ.js`
- variants: Desktop (`jRXYa6AaO`), Phone (`o6R_blFxt`)
- editable props: Name 1: String = “Abhishek”; and: String = “&”; Name 2: String = “Kanika”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-1o2x9ao` — M 0,13091 390×66 · D 0,10403 1440×105
    - **Bride** _text_ `.framer-g0yo23` — M 91,13091 209×18 · D 546,10403 348×30
      - text: “Abhishek / Abhishek” — font(M): Cormorant Upright 60px/18.06px w400 ls normal #adbaff — font(D): Cormorant Upright 100px/30.1px w400 ls normal #adbaff
    - **&** _text_ `.framer-1snbgqb` — M 157,13109 75×30 · D 664,10433 113×45
      - text: “& / &” — font(M): Cormorant Upright 100px/30.1px w400 ls normal #00eaff — font(D): Cormorant Upright 150px/45.15px w400 ls normal #00eaff
    - **Groom** _text_ `.framer-19aos8w` — M 112,13139 166×18 · D 581,10478 277×30
      - text: “Kanika / Kanika” — font(M): Cormorant Upright 60px/18.06px w400 ls normal #3fa9ff — font(D): Cormorant Upright 100px/30.1px w400 ls normal #3fa9ff

### Thing to know - Info — generated · `../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/9HDYA9mO3oTKd6u4RRti/S6daifW1rDlgrRwc7sbM/ZRbsVaPgC.js`
- variants: Desktop (`J1jpdeNFp`), Phone (`NhYDSHdkA`)
- editable props: Icon: ResponsiveImage; Title: String = “Hashtag”; Info: String = “While posting photos on social media please use the hashtag ”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-ws2yct` — M 79,10859 233×141 · D 239,9162 233×141
    - **(unnamed)** _frame_ `.framer-1nqscw9` — M 95,10859 200×141 · D 256,9162 200×141
      - **ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1** _image_ `.framer-1w0x74n` — M 136,10799 119×119 · D 320,9145 71×71
      - **Hashtag** _text_ `.framer-mmvjnq` — M 32,10927 327×71 · D 239,9224 234×38
        - text: “Hashtag / Hashtag” — font(M): Cormorant Upright 59px/70.8px w400 ls normal #e6d3ff — font(D): Cormorant Upright 32px/38.4px w400 ls normal #e6d3ff
      - **#BadriKiDulhania** _text_ `.framer-1qb8kic` — M 95,11007 200×54 · D 256,9270 200×50
        - text: “#BadriKiDulhania / While posting photos on social media please use the hashtag - #BadriKiDulhania” — font(M): Cormorant 15px/18px w400 ls normal #e6d3ff — font(D): Cormorant 14px/16.8px w400 ls normal #e6d3ff

### Mantra 2 — generated · `../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/Ckw05akzs7HTK2cqTGlm/u0OkcghRZb4rneDKpnhO/qW0bAXyVu.js`
- editable props: Mantra: String = “ॐ श्री गणेशाय नम”
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-17ujsoy` — M 133,1753 124×23 · D 658,1679 124×23
    - computed(M): overflow:clip
    - **ॐ श्री गणेशाय नम** _text_ `.framer-icwubz` — M 133,1753 124×23 · D 658,1679 124×23
      - text: “ॐ श्री गणेशाय नम” — font(M): Gotu 15px/22.5px w400 ls normal #e6d3ff

### withoutFramerUI — code · `../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/GvlqAT9F1KRgwMIu11TJ/yYdnYY4ppA2AeGEealed/Combined.js`
- `withoutFramerUI` code override (HOC): injects a <style> hiding `#__framer-badge-container` and the Framer editor bar. Not needed in a rebuild.

### See the route — generated · `../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/Hg6Iciswk73vdOBF9exf/78C2wmyXfgmC2FVyw4OI/jQWVylDLi.js`
- variants: Desktop (`fZ4Ix4Xet`), Phone (`lAXr04cRF`)
- editable props: Location: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _image_ `.framer-gk1ruy` — M -247,6538 884×945 · D 361,4904 718×768
    - asset: `assets/images/eJP5CWHTXk7vpBFwgKNnevhWwso.png` (1024×1024, fit stretch, pos center center)
    - **(unnamed)** _frame_ `.framer-1el3ec7` — M 110,6951 170×196 · D 635,5201 170×196
      - computed(M): position:absolute; top:412.969px
      - **See the route** _text_ `.framer-h9wqbf` — M 35,6877 321×154 · D 560,5147 321×115
        - text: “See the / route / See the / route” — font(M): Cormorant Upright 120px/76.8px w400 ls normal #4e3474 — font(D): Cormorant Upright 90px/57.6px w400 ls normal #4e3474
      - **Click to open the map** _text_ `.framer-45zct4` — M 110,7059 170×20 · D 635,5290 170×20
        - text: “Click to open the map” — font(M): Cormorant 17px/20.4px w400 ls normal #4e3474
      - **ChatGPT Image Aug 20, 2025 at 01_02_57 PM 1** _image_ `.framer-okxxtm` — M 157,7107 76×114 · D 682,5338 76×114
        - asset: `assets/images/iS3ts4kTWQdx3wHxV4eRWhlM6GY.png` (1024×1536, fit fill)
        - link: {'$ref': 'mbbsTWHqX'}

### WhatsApp link — generated · `../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/JzhED4gEQquMibgDiuNt/ZftdCQnxw5YBKCIobrS6/dnS84hjFr.js`
- editable props: WhatsApp: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _image_ `.framer-1xtf5zg` — M -83,9767 556×556 · D 442,7961 556×556
    - asset: `assets/images/0OP0chhTYt5XIODuolhFrRLMEXI.png` (601×601, fit fill)
    - **Looking forward to see you** _text_ `.framer-1pkypk9` — M 46,9901 298×144 · D 571,8095 298×144
      - computed(M): position:absolute; top:134px; transform:matrix(1, 0, 0, 1, -149, 0)
      - text: “Looking forward to see you” — font(M): Cormorant Upright 60px/48px w400 ls normal #ffffff
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
    - **Click the link to RSVP** _text_ `.framer-17iwojs` — M 41,10077 308×21 · D 566,8271 308×21
      - computed(M): position:absolute; top:309.875px; transform:matrix(1, 0, 0, 1, -154, 0)
      - text: “Click the link to RSVP” — font(M): Cormorant 17.61px/21.132px w400 ls normal #ffffff
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
    - **WhatsApp Link** _image_ `.framer-1lbfqcp` — M 136,10104 119×119 · D 661,8298 119×119
      - computed(M): position:absolute; top:337px; transform:matrix(1, 0, 0, 1, -59.5, 0)
      - asset: `assets/images/nlWOMLIMhz1MNMSV0qDfTHbCJUc.png` (1024×1024, fit fill)
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
      - link: {'$ref': 'nJ7HcFiVz'}

### Family message — generated · `../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/mr6diRxTWuerOOXTKNpJ/L1pHQ6to1TYJcIZ1w222/DvdUC6gqM.js`
- editable props: Message: String = “Our families are excited that you are able to join us in cel”
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-133hv0k` — M 40,14198 310×34 · D 511,11513 418×34
    - **Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives.** _text_ `.framer-1rwre08` — M 70,14198 250×34 · D 541,11513 358×34
      - text: “Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. ” — font(M): Cormorant Upright 14px/16.8px w400 ls normal #ffffff

### Audio — code · `../../framer-source/src/SlideShow/framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js`
- editable props: Source: Enum;  : String;  : File; Playing: Boolean; Loop: Boolean; Progress: Number; volume: Number; Progress: Color = “{'$expr': 'Audio.defaultProps.progressColor'}”; Track: Color = “{'$expr': 'Audio.defaultProps.trackColor'}”; Player: Color = “{'$expr': 'Audio.defaultProps.background'}”; Font: None; gap: Number; Play/Pause: Boolean; Track: Boolean; Time: Boolean; On Leave: Boolean; On Play: Enum; onPlay: EventHandler; onPause: EventHandler; onEnd: EventHandler; onTimeUpdate: EventHandler
- Framer's stock Audio player (default-utils). Renders a <div> (background colour, padding, radius) containing `<audio class='framer-audio' preload='metadata' loop>` and a 16px play/pause SVG icon (no track/time in these templates: showTrack=false, showTime=false). Starts paused (`playing:false`; autoplay is blocked anyway); clicking the icon toggles `audio.play()`/`pause()`; `pauseOnExit:true` pauses it when the player scrolls out of view (the player sits in a sticky 'Music' frame so it stays in view); `onPlayGlobalPauseOption` 'continue'. Rebuild: a fixed round button toggling a looping <audio>.

### Couple's names 2 — generated · `../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/sXlmhalLAaQ7xSQSwnM0/6XY6rtQ47wFkg9VgeayJ/TY5o_js_2.js`
- variants: Desktop + tablet (`GL0XiSXPn`), Phone (`UqNwCmL3c`)
- editable props: Name 1: String = “Abhishek”; Name 2: String = “Kanika”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + tablet** _frame_ `.framer-92bqda` — M 0,2348 390×235 · D 0,2320 1440×568
    - **Aaditya** _text_ `.framer-1xeng68` — M 73,2348 243×95 · D 459,2320 521×210
      - text: “Abhishek / Abhishek” — font(M): Cormorant Upright 70px/133.07px w400 ls normal #e6d2ff — font(D): Cormorant Upright 150px/285.15px w400 ls normal #e6d2ff
    - **&** _text_ `.framer-3lgz0f` — M 169,2443 53×77 · D 661,2530 117×172
      - text: “& / &” — font(M): Cormorant Upright 70px/77px w400 ls normal #e6d2ff — font(D): Cormorant Upright 156px/171.6px w400 ls normal #e6d2ff
    - **Veera** _text_ `.framer-2fhrb9` — M 98,2520 193×63 · D 513,2701 414×186
      - text: “Kanika / Kanika” — font(M): Cormorant 70px/42.07px w400 ls normal #e6d2ff — font(D): Cormorant 150px/90.15px w400 ls normal #e6d2ff

### Message — generated · `../../framer-source/src/TfVJaka8I/framerusercontent.com/modules/uW5Un89YTutKb6sGfGjA/1WoDXFG06n37K31QVWae/TfVJaka8I.js`
- variants: Desktop + tablet (`uhz8VnBzv`), Phone (`S9MRRk9Jl`)
- editable props: Message: String = “We are both so delighted that you are able to join us in cel”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + tablet** _frame_ `.framer-2fnoyj` — M 40,8774 310×297 · D 300,6931 840×297
    - computed(M): overflow:clip
    - **Message** _text_ `.framer-u7ok4r` — M 40,8802 310×242 · D 300,6981 840×198

### withoutFramerBadge — code · `../../framer-source/src/Badge/framerusercontent.com/modules/VYwjUw0JbT5Xc6oJafh8/AoLWWVDKeyme3FruyPQ5/Badge.js`
- `withoutFramerBadge` code override: injects CSS hiding the 'Made in Framer' badge. Not needed in a rebuild.

### Countdown — code · `../../framer-source/src/SlideShow/framerusercontent.com/modules/YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js`
- editable props: Date: Date = “{'$expr': 'defaultDate.toISOString()'}”; UTC: Number = “0”; Style: Object; font: Font; color: Color = “#999”; Label: Color = “rgba(153,153,153,0.5)”; onComplete: EventHandler
- Benjamin den Boer's Countdown. `difference = new Date(date).setUTCHours(pickTime) - now`; re-renders every second (setTimeout aligned to the next whole second); renders `<p>` with days/hours/minutes(/seconds) and either ':' separators (labelType=true) or custom labels D/H/M/S (labelType=false) coloured with labelColor; tabular-nums; when the date has passed it renders the literal string `00:00:00:00`. Hidden (visibility) until first client render.

### Smooth Scroll — code · `../../framer-source/src/SmoothScroll_Prod/framerusercontent.com/modules/Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js`
- editable props: Intensity: Number = “10”
- Framer-University 'Smooth Scroll' code component. Instantiates Lenis 1.1.9 (`new Lenis({duration: intensity/10})`, so intensity 10 -> duration 1.0s), drives it with a requestAnimationFrame loop, scrolls to top on mount, stops Lenis when any element has `data-frameruni-stop-scroll` or <html> has overflow:hidden (MutationObserver), adds `data-lenis-prevent` to every element with overflow:auto, and hijacks same-page #anchor links to `lenis.scrollTo(hash, {offset: -scrollMarginTop})`. Injects CSS: `html.lenis{height:auto}`, `.lenis.lenis-smooth{scroll-behavior:auto!important}`, `.lenis.lenis-stopped{overflow:hidden}`. Rebuild: `new Lenis({ duration: 1 })` + rAF loop (or lenis/react).

### Moon — generated · `../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/zObKrVtiVHvtIqEXGYDh/jhPWQ3VXDAQIzAT9yVwY/r2lOaxLNK.js`
- variants: Desktop (`VytUo85jY`), Phone (`FJ3_AMlrJ`)
- editable props: Instagram: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _image_ `.framer-n9jl7t` — M -182,12276 755×789 · D 470,9463 500×523
    - asset: `assets/images/unZZWhOkyxdkg8F1mKw33yJK5pQ.png` (508×531, fit fill)
    - **(unnamed)** _frame_ `.framer-1hk10wr` — M -47,12425 484×490 · D 586,9593 267×262
      - computed(M): position:absolute; top:149px
      - **Follow the action** _text_ `.framer-l8iqvm` — M 3,12521 383×118 · D 586,9597 267×95
        - text: “Follow / the action / Follow / the action” — font(M): Cormorant Upright 80px/59.2px w400 ls normal #4e3474 — font(D): Cormorant Upright 64px/47.36px w400 ls normal #4e3474
      - **Click to open Instagram** _text_ `.framer-4h7v7t` — M 84,12668 222×24 · D 590,9717 259×24
        - text: “Click to open Instagram” — font(M): Cormorant 20px/24px w400 ls normal #4e3474
      - **ChatGPT Image Aug 20, 2025 at 01_02_57 PM 1** _image_ `.framer-sx6vrq` — M 150,12721 89×98 · D 681,9766 78×86
        - asset: `assets/images/a419J1KdzVtZR9Jh5dZ3Lyu6RU.png` (236×260, fit stretch, pos center center)
        - link: {'$ref': 'HLKkJyfN9'}

### Slideshow — code · `../../framer-source/src/SlideShow/framerusercontent.com/modules/zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js`
- editable props: Content: Array; Direction: Enum = “{'$expr': 'Slideshow.defaultProps.direction'}”; Auto Play: Boolean = “True”; Interval: Number = “1.5”; Draggable: Boolean = “False”; Current: Number = “{'$expr': 'Slideshow.defaultProps.startFrom'}”; Effects: Object; Align: Enum = “center”; Items: Number = “{'$expr': 'Slideshow.defaultProps.itemAmount'}”; Gap: Number; Padding: FusedNumber = “0”; Radius: Number = “0”; Transition: Transition = “{'$expr': 'Slideshow.defaultProps.transitionControl'}”; Clipping: Object; Arrows: Object; Dots: Object
- Framer's stock Slideshow (v2) code component: infinite looping carousel of slot children with autoplay every `intervalControl` seconds, spring transition (`transitionControl`), optional drag, arrows (arrowOptions), progress dots (progressOptions), fade/clipping (fadeOptions), 3D effects (effectsOptions: scale/rotate/opacity/perspective for non-active slides), pauses when off-screen unless playOffscreen. Rebuild: Embla/Swiper/Keen with loop+autoplay, or a small custom Motion carousel.

### Watermark — generated · `../../framer-source/src/KHQgVYK_f/framerusercontent.com/modules/9385S7VAUetG1ggUmXL4/hGAkpfybG30whn3MqLVP/KHQgVYK_f.js`
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-15br9zz` — M 24,492 343×77 · D 991,449 327×73
    - computed(M): borderTopLeftRadius:38.81px
    - fx: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
    - **Missing Piece Logo** _image_ `.framer-1ecq5nh` — M -30,492 446×77 · D 940,449 423×73
      - computed(M): mixBlendMode:exclusion
      - asset: `assets/images/3vpFOuN5tHb2JuYqzoPGPaRcA.png` (1024×1024, fit fill)

### Floating button — generated · `../../framer-source/src/LpQMHSxlP/framerusercontent.com/modules/EKd50zxPNo2T6wjYZo90/9v2Dq260MavxErwySvDN/LpQMHSxlP.js`
- variants: Variant 1 (`PeCAeFQ05`), Buy button - 1999 (`L2SppujR3`)
- editable props: Link: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _text-fragment_ `.framer-149jzij` — M 72,636 246×48 · D 1154,33 246×48
    - computed(M): backgroundColor:rgba(255, 255, 255, 0.73); borderTopLeftRadius:38.81px
    - text: “Buy Now  / INR 3999 / INR 1999” — font(M): Manrope 22px/26.4px w600 ls -0.44px #000000
    - link: {'$ref': 'oYsZVBOnc', '$expr': 'undefined'}
    - **₹ 5999** _text_ `.framer-z9wsth` — M 106,647 91×26 · D 1188,44 91×26
      - text: “Buy Now ” — font(M): Manrope 22px/26.4px w600 ls -0.44px #000000
    - **₹ 5999** _text_ `.framer-1uyt5ek` — M 229,649 74×22 · D 1311,46 74×22
      - text: “INR 3999 / INR 1999” — font(M): Manrope 18px/21.6px w600 ls -0.36px #ffffff

### Family names 2 — generated · `../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/fQnnzLFZbWOCfriEjnEx/M0E6pVfqGlJOJKasSWGM/sFD5X5Hsy.js`
- variants: Desktop + tablet (`A7oG51jV2`), Phone (`DoRZs8Vt_`)
- editable props: Blessing of: String = “With the heavenly blessings of ”; Grandparents: String = “Smt. Sita Devi & Sm. Kamal Mittal”; Parents: String = “Mrs. Lata & Mr. Kishore Kapoor”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + tablet** _frame_ `.framer-hw73z3` — M 0,1929 390×206 · D 0,1888 1440×256
    - computed(M): overflow:clip
    - **With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri** _text_ `.framer-12vqqeu` — M 89,1967 212×20 · D 561,1926 318×30
      - text: “With the heavenly blessings of  / With the heavenly blessings of ” — font(M): Cormorant Upright 20px/20px w400 ls -0.6px #e6d2ff — font(D): Cormorant Upright 30px/30px w400 ls -0.9px #e6d2ff
    - **With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri** _text_ `.framer-1bbvm6z` — M 63,1997 263×20 · D 523,1966 395×30
      - text: “Smt. Sita Devi & Sm. Kamal Mittal / Smt. Sita Devi & Sm. Kamal Mittal” — font(M): Cormorant Upright 20px/20px w400 ls -0.6px #e6d2ff — font(D): Cormorant Upright 30px/30px w400 ls -0.9px #e6d2ff
    - **and** _text_ `.framer-1tg6hsf` — M 179,2027 32×30 · D 696,2006 48×45
      - text: “—— / ——” — font(M): Cormorant Upright 20px/30px w400 ls -0.6px #e6d2ff — font(D): Cormorant Upright 30px/45px w400 ls -0.9px #e6d2ff
    - **Mrs. Lata & Mr. Kishore Kapoor** _text_ `.framer-1i1bqsu` — M 83,2067 225×30 · D 551,2061 337×45
      - text: “Mrs. Lata & Mr. Kishore Kapoor / Mrs. Lata & Mr. Kishore Kapoor” — font(M): Cormorant Upright 20px/30px w400 ls -0.6px #e6d2ff — font(D): Cormorant Upright 30px/45px w400 ls -0.9px #e6d2ff

### Event Card — generated · `../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/tZJHjcvZ7BzUu3eU1xYc/Oab4oF8kCbvv1FewGsVx/vdZO2iG_9.js`
- variants: Event Card - Desktop (`YTjLd8kDk`), Event Card - Phone (`LegJflOTb`), Tablet (`M3dJlO3Ri`)
- editable props: Event: String = “Mehendi”; Date: String = “Thursday, January 25th ”; Image: ResponsiveImage; Venue: String = “JW Mariott, Mussoorie”; Time: String = “6pm Onwards”
- uses: sharedStyle
- **(unnamed)** _frame_ `` — M – · D –
  - **Event Card - Desktop ** _frame_ `.framer-1r33axl` — M -93,2773 577×595 · D 235,3207 480×519
    - **All elements** _frame_ `.framer-mj6uan` — M -98,2854 586×484 · D 235,3225 480×484
      - **Event card** _frame_ `.framer-gmp0mt` — M -98,2774 587×457 · D 235,3196 480×374
        - **(unnamed)** _frame_ `.framer-1wf6mf2` — M -132,2867 655×262 · D 235,3259 480×262
          - computed(M): position:absolute; top:223.922px; transform:matrix(1, 0, 0, 1, -327.5, -131)
          - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateY(-50%) ${t}`'}
          - **Inside** _image_ `.framer-1wd6ffz` — M 96,2862 197×296 · D 396,3269 158×237
            - computed(M): position:absolute; top:-5px; zIndex:1; borderTopLeftRadius:113.76px; transform:matrix(1, 0, 0, 1, -98.5781, 0)
            - fx: transformTemplate: {'$ref': 'transformTemplate2', '$expr': '(_,t)=>`translate(-50%, -50%) ${t}`'}
        - **Cane border** _image_ `.framer-1ii7uku` — M 6,2774 378×461 · D 321,3196 309×377
          - computed(M): filter:drop-shadow(rgba(0, 0, 0, 0.8) 0px 0px 9px)
          - asset: `assets/images/igxDnCEjBozB9NGYPnTUlljFk.png` (1024×1536, fit fill)
          - **Left gold leaves** _image_ `.framer-lw8yq8` — M -135,2655 415×414 · D 235,3075 382×381
            - computed(M): position:absolute; top:-119px
            - asset: `assets/images/lkjJYEzOGIA7bz1eXTWpMfHpsjc.png` (2914×2891, fit fit, pos center center)
        - **Right gold leaves** _image_ `.framer-mw81tp` — M 36,2818 595×595 · D 333,3330 323×322
          - computed(M): position:absolute; top:124px; transform:matrix(-0.866025, -0.5, 0.5, -0.866025, 0, 0)
          - asset: `assets/images/lkjJYEzOGIA7bz1eXTWpMfHpsjc.png` (2914×2891, fit fit, pos center center)
      - **(unnamed)** _frame_ `.framer-wkk6z1` — M -98,3231 586×186 · D 235,3570 480×168
        - **Event name** _text_ `.framer-1sla6rb` — M 100,3231 190×83 · D 397,3570 155×68
          - text: “Mehendi / Mehendi / Mehendi” — font(M): Cormorant Infant 55px/82.5px w400 ls normal #e6d3ff — font(D): Cormorant Infant 45px/67.5px w400 ls normal #e6d3ff
        - **Date and day** _text_ `.framer-kbffm1` — M -98,3314 586×17 · D 235,3637 480×14
          - text: “Thursday, January 25th / JW Mariott, Mussoorie / 6pm Onwards / Thursday, January 25th / JW Mariott, Mussoorie / 6pm Onwards / Thursday, January 25th / JW Mariott, Mussoorie / 6pm Onwards” — font(M): Cormorant 17px/17px w400 ls normal #e6d3ff — font(D): Cormorant 14px/14px w400 ls normal #e6d3ff
        - **Venue** _text_ `.framer-ah2i2x` — M -98,3331 586×14 · D 235,3651 480×14
          - text: “Thursday, January 25th / JW Mariott, Mussoorie / 6pm Onwards” — font(M): Cormorant 14px/14px w400 ls normal #e6d3ff
        - **Time** _text_ `.framer-qvgap9` — M -98,3345 586×14 · D 235,3665 480×14
          - text: “Thursday, January 25th / JW Mariott, Mussoorie / 6pm Onwards” — font(M): Cormorant 14px/14px w400 ls normal #e6d3ff
        - **Location** _frame_ `.framer-muryeq` — M -98,3359 586×58 · D 235,3679 480×58
          - **Map link** _text_ `.framer-1hgedki` — M -98,3381 586×14 · D 235,3701 480×14
            - text: “See the route” — font(M): Cormorant 14px/14px w700 ls normal #e6d3ff

### sharedStyle — generated · `../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/ObwW49yG8fy1HMWNyiJA/8zsDcbfvnCnN9MfrZZSl/O_RrSeicO.js`

### Names — generated · `../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/I4GA5SzXtlnIM52lgll9/BaJTJlHZOlFJiwcnxnMH/WWcA4xoYs.js`
- variants: Desktop (`Vye0uw2AD`), Tablet (`dlWKLOMte`), Phone (`BolKfP6ix`)
- editable props: Name 1: String = “ABHISHEK”; Name 2: String = “KANIKA”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-cul24p` — M 130,131 120×141 · D 483,179 473×200
    - fx: parallax: speed=70% offset=0 adjustPosition=False
    - **(unnamed)** _frame_ `.framer-yecg9q` — M 68,131 245×48 · D 485,179 471×60
      - fx: appear(on load, optimized): {rotate:12, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0]
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “ABHISHEK”
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “ABHISHEK”
    - **(unnamed)** _frame_ `.framer-1yvpwq4` — M 138,179 104×48 · D 629,249 182×60
      - fx: appear(on load, optimized): {rotate:15, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0]
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “WEDS”
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “WEDS”
    - **(unnamed)** _frame_ `.framer-u5rkni` — M 94,227 193×45 · D 535,319 370×60
      - fx: appear(on load, optimized): {rotate:-10, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0]
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “KANIKA”
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “KANIKA”
