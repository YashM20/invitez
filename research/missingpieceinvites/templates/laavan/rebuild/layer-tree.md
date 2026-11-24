# laavan — Framer layer tree

Demo: https://www.missingpieceinvites.com/demos/laavan · page source: `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/hhp9GoWjff9HMAoAmfxn/vUz4oLhCKGHyyjO7Ye4d/v7ioiZkQ5.js`

Breakpoints: **Desktop** `(min-width: 1200px)` (`.framer-v-1c5acqi`), **Tablet** `(min-width: 810px) and (max-width: 1199.98px)` (`.framer-v-11qgj4d`), **Phone** `(max-width: 809.98px)` (`.framer-v-1kn64p5`)

Page height: mobile 14729px · desktop 11816px

Legend: `M`/`D` = measured box on mobile (390w) / desktop (1440w) as `x,y w×h` in document px; `css` = authored Framer CSS (Desktop base → `Phone:` overrides); trivial unnamed wrappers are collapsed. Full data incl. computed styles: `layer-tree.json`.

## Page
- **(unnamed)** _frame_ `.framer-1c5acqi` — M 0,0 390×14729 · D 0,0 1440×11816
  - css: background-color:#ffffff; display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:1200px; · Phone: width:390px
  - computed(M): overflow:clip; backgroundColor:rgb(255, 255, 255)
  - **Smooth Scroll** _code-component: Smooth Scroll_ `.framer-f6ywac-container` — M hidden · D hidden
    - css: height:auto; position:relative; width:auto
    - props: Intensity=20
  - **Main ** _frame_ `.framer-92nim8` — M 0,0 390×14729 · D 0,0 1440×11816
    - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%
    - computed(M): overflow:clip
    - **Buy button stack** _frame_ `.framer-11ha1pw` — M 0,620 390×1 · D 0,0 1440×1
      - css: bottom:10px; display:flex; flex-direction:row; gap:10px; height:1px; padding:0px; position:sticky; top:0px; width:100%; z-index:10; · Phone: top:620px
      - computed(M): position:sticky; top:620px; zIndex:10
      - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
      - **Floating button** _component: Floating button_ `.framer-1cb9m8e-container` — M 72,636 246×48 · D 1154,27 246×48
        - css: height:48px; position:absolute; right:40px; top:27px; width:auto; z-index:10; · Phone: left:50%; right:unset; top:16px
        - computed(M): position:absolute; top:16px; zIndex:10; transform:matrix(1, 0, 0, 1, -123, 0)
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
LK, 13999, LKR; Link=https://rzp.io/rzp/laavan; Variant=Variant 1
        - props by breakpoint: {"Phone": {"transformTemplate": {"$ref": "transformTemplate1", "$expr": "(_,t)=>`translateX(-50%) ${t}`"}}}
    - **Watermark** _frame_ `.framer-1bm61e4` — M 0,10 390×1 · D 0,130 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:130px; width:100%; z-index:10; · Phone: gap:10px; top:10px; z-index:9
      - computed(M): position:sticky; top:10px; zIndex:9
      - **Watermark** _component: Watermark_ `.framer-13ulkcq-container` — M 24,492 343×77 · D 991,449 327×73
        - css: height:73px; left:calc(80.16666666666669% - 327px / 2); position:absolute; top:calc(35500% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(52000% - 77px / 2); width:343px
        - computed(M): position:absolute; top:481.5px; zIndex:3; opacity:0.37
    - **Watermark** _frame_ `.framer-1p344km` — M 0,10 390×1 · D – · hidden on Desktop,Tablet
      - css: bottom:0px; display:flex; flex-direction:row; gap:10px; height:1px; padding:0px; position:sticky; top:10px; width:100%; z-index:9
      - computed(M): position:sticky; top:10px; zIndex:9
      - **Watermark** _component: Watermark_ `.framer-131h4c9-container` — M 24,652 343×77 · D –
        - css: height:77px; left:calc(50.00000000000002% - 343px / 2); position:absolute; top:calc(68000% - 77px / 2); width:343px; z-index:3
        - computed(M): position:absolute; top:641.5px; zIndex:3; opacity:0.37
    - **Watermark** _frame_ `.framer-xqr4lm` — M 0,10 390×1 · D 0,130 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:130px; width:100%; z-index:10; · Phone: gap:10px; top:10px; z-index:9
      - computed(M): position:sticky; top:10px; zIndex:9
      - **Watermark** _component: Watermark_ `.framer-goxqta-container` — M 24,345 343×77 · D 167,448 327×73
        - css: height:73px; left:calc(22.91666666666669% - 327px / 2); position:absolute; top:calc(35400% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(37300% - 77px / 2); width:343px
        - computed(M): position:absolute; top:334.5px; zIndex:3; opacity:0.37
    - **Watermark** _frame_ `.framer-5lc1yq` — M 0,10 390×1 · D 0,50 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:50px; width:100%; z-index:10; · Phone: gap:10px; top:10px; z-index:9
      - computed(M): position:sticky; top:10px; zIndex:9
      - **Watermark** _component: Watermark_ `.framer-3b1ieh-container` — M 24,193 343×77 · D 557,158 327×73
        - css: height:73px; left:calc(50.00000000000002% - 327px / 2); position:absolute; top:calc(14400% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(22100% - 77px / 2); width:343px
        - computed(M): position:absolute; top:182.5px; zIndex:3; opacity:0.37
      - **Trans** _image_ `.framer-ss5psv` — M 0,10 392×850 · D – · hidden on Desktop,Tablet
        - css: aspect-ratio:0.4612676056338028 / 1; height:auto; left:0px; position:absolute; right:-2px; top:0px; z-index:9
        - computed(M): position:absolute; top:0px; zIndex:9
        - asset: `assets/images/CrkrJDdeoM65OHFWoOmjt0Jln9Y.png` (393×852, fit fill)
    - **Watermark** _frame_ `.framer-8nkw8h` — M – · D 0,50 1440×1 · hidden on Tablet,Phone
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:50px; width:100%; z-index:10
      - **Watermark** _component: Watermark_ `.framer-1pq4zok-container` — M – · D 613,375 215×48
        - css: height:48px; left:calc(50.00000000000002% - 215px / 2); position:absolute; top:calc(34900% - 48px / 2); width:215px; z-index:3
    - **Watermark** _frame_ `.framer-q0seaw` — M 0,10 390×1 · D 0,150 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:150px; width:100%; z-index:10; · Phone: gap:10px; top:10px; z-index:9
      - computed(M): position:sticky; top:10px; zIndex:9
      - **Watermark** _component: Watermark_ `.framer-10wnbjq-container` — M 24,59 343×77 · D 557,630 327×73
        - css: height:73px; left:calc(50.00000000000002% - 327px / 2); position:absolute; top:calc(51600% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(8700% - 77px / 2); width:343px
        - computed(M): position:absolute; top:48.5px; zIndex:3; opacity:0.37
    - **Music** _frame_ `.framer-1gqvnlz` — M 195,620 1×1 · D 720,10 1×1
      - css: display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:10px; width:min-content; z-index:10; · Phone: top:620px
      - computed(M): position:sticky; top:620px; zIndex:10
      - **Add your music file** _code-component: Audio_ `.framer-1o8qstj-container` — M 320,638 41×41 · D 1255,90 1×30
        - css: height:29px; position:absolute; right:-536px; top:80px; width:1px; z-index:10; · Phone: height:39px; right:-165px; top:19px; width:39px
        - computed(M): position:absolute; top:19px; zIndex:10; transform:matrix(1.05343, 0, 0, 1.05343, 0, 0)
        - fx: loop: to {scale:1.1} [type=spring duration=1 bounce=0.15 delay=0] repeatType=mirror repeatDelay=0 pauseOffscreen=False
        - props: Player=rgba(255, 50, 153, 0.9); borderRadius=8; bottomLeftRadius=8; bottomRightRadius=8; Font={}; gap=15; isMixedBorderRadius=False; Loop=True; padding=14; paddingBottom=14; paddingLeft=14; paddingPerSide=False; paddingRight=14; paddingTop=14; On Leave=True; Playing=True; Progress=0; Progress=rgb(255, 255, 255); Play/Pause=True; Time=False; Track=False; srcFile=https://framerusercontent.com/assets/IqXTXCM6kJAiPMm70RAYfMDDgo.mp3; Source=Upload; srcUrl=https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3; topLeftRadius=8; topRightRadius=8; Track=rgb(255, 255, 255); volume=100
        - props by breakpoint: {"Phone": {"background": "rgba(253, 58, 153, 0.9)", "borderRadius": 20, "bottomLeftRadius": 20, "bottomRightRadius": 20, "onPlayGlobalPauseOption": "pause", "padding": 10, "paddingBottom": 10, "paddingLeft": 10, "paddingRight": 10, "paddingTop": 10, "srcUrl": "", "topLeftRadius": 20, "topRightRadius
    - **Section 1 ** _frame_ `.framer-1gvjr7v` — M 0,7 390×7864 · D 0,7 1440×5713
      - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%
      - computed(M): overflow:clip
      - **Structure** _image_ `.framer-1c5q9wf` — M 0,7 390×7864 · D 0,7 1440×5713
        - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%; · Phone: z-index:1
        - computed(M): zIndex:1
        - asset: `assets/images/IyfoMSldPC65lQYlITBQfTn6SwI.png` (1347×4645, fit fill, pos center top)
        - **Lanterns** _frame_ `.framer-1w8kpe7` — M 0,7 390×86 · D – · hidden on Desktop,Tablet
          - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:100%
          - computed(M): mixBlendMode:hard-light
          - **Lantern** _frame_ `.framer-l15021` — M -3,20 42×61 · D –
            - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:35px
            - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
            - fx: appear(on load, optimized): {rotate:15, y:700} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
            - fx: parallax: speed=70% offset=0 adjustPosition=False
          - **Lantern** _frame_ `.framer-1ohjxfl` — M 33,37 18×25 · D –
            - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:14px
            - computed(M): transform:matrix(0.978148, -0.207912, 0.207912, 0.978148, 0, 0)
            - fx: appear(on load, optimized): {rotate:-20, y:400} -> {rotate:-12} [type=spring duration=5.2 bounce=0.2 delay=0]
            - fx: parallax: speed=70% offset=0 adjustPosition=False
          - **Lantern** _frame_ `.framer-13o00ne` — M 335,6 61×87 · D –
            - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:50px
            - computed(M): transform:matrix(0.990268, -0.139173, 0.139173, 0.990268, 0, 0)
            - fx: appear(on load, optimized): {rotate:-20, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
            - fx: parallax: speed=40% offset=0 adjustPosition=False
          - **Lantern** _frame_ `.framer-oohkba` — M 303,22 43×57 · D –
            - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:31px
            - computed(M): transform:matrix(0.965926, 0.258819, -0.258819, 0.965926, 0, 0)
            - fx: appear(on load, optimized): {rotate:-20, y:400} -> {rotate:15} [type=spring duration=5.2 bounce=0.2 delay=0]
            - fx: parallax: speed=40% offset=0 adjustPosition=False
          - **(unnamed)** _frame_ `.framer-2dxbd2` — M 49,7 260×86 · D –
            - css: display:flex; flex-direction:row; gap:10px; height:86px; padding:0px; position:relative; width:1px
            - computed(M): mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-1bhq9f` — M 149,49 33×46 · D –
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:26px
              - computed(M): transform:matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-opoko1` — M 187,63 21×31 · D –
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:18px
              - computed(M): transform:matrix(0.994522, -0.104528, 0.104528, 0.994522, 0, 0)
              - fx: appear(on load, optimized): {rotate:-12, y:300} -> {rotate:-6} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
        - **Lanterns** _frame_ `.framer-z2rotb` — M 0,309 390×172 · D 0,7 1440×172
          - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%
          - **Lanter stack** _frame_ `.framer-1udxw8g` — M 0,309 190×172 · D 0,7 740×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px 0px 0px 150px; position:relative; width:1px; · Phone: padding:0px 0px 0px 10px
            - computed(M): mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-12ypwij` — M 58,350 62×90 · D 145,50 60×87
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:50px; · Phone: width:52px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:300} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-1c9uby8` — M 113,376 27×38 · D 193,36 79×114
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:65px; · Phone: width:22px
              - computed(M): transform:matrix(0.990268, -0.139173, 0.139173, 0.990268, 0, 0)
              - fx: appear(on load, optimized): {rotate:-20, y:500} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=30% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-ueolwz` — M 137,309 53×172 · D 265,7 475×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-z9eqg7` — M 143,307 41×60 · D 482,5 42×61
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:35px
                - computed(M): transform:matrix(0.994522, 0.104528, -0.104528, 0.994522, 0, 0)
                - fx: appear(on load, optimized): {rotate:30, y:300} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=30% offset=0 adjustPosition=False
                - fx on Phone: appear(on load, optimized): {rotate:30, y:300} -> {rotate:6} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=30% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-13big0y` — M 10,309 53×172 · D – · hidden on Desktop,Tablet
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-shd7h6` — M 21,308 30×47 · D –
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:28px
                - computed(M): transform:matrix(0.99863, -0.052336, 0.052336, 0.99863, 0, 0)
                - fx: appear(on load, optimized): {rotate:-20, y:300} -> {rotate:-3} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=30% offset=0 adjustPosition=False
          - **Lanterns** _frame_ `.framer-t6uyc6` — M 200,309 190×172 · D 750,7 690×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px 0px 0px 100px; position:relative; width:1px; · Phone: padding:0px 0px 0px 10px
            - computed(M): mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-ctpzbg` — M 241,349 63×92 · D 845,47 63×92
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px
              - computed(M): transform:matrix(0.992546, -0.121869, 0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:10, y:600} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-dzhv3b` — M 207,364 43×62 · D 897,37 76×111
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:64px; · Phone: width:36px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:-20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-m8e3jy` — M 299,309 91×172 · D 967,7 473×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px; · Phone: padding:20px 0px 0px 0px
              - **Lantern** _frame_ `.framer-10trlxu` — M 322,327 45×66 · D 1149,2 108×158
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:91px; · Phone: width:38px
                - computed(M): transform:matrix(0.992546, -0.121869, 0.121869, 0.992546, 0, 0)
                - fx: appear(on load, optimized): {rotate:30, y:300} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=60% offset=0 adjustPosition=False
        - **Heading + Lanterns** _frame_ `.framer-1g8f70r` — M 0,93 390×216 · D 0,179 1440×212
          - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%
          - **Lanterns** _frame_ `.framer-hp3yaa` — M 0,93 120×216 · D 0,199 473×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: padding:44px 0px 0px 0px; z-index:1
            - computed(M): zIndex:1; mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-1m5hs4q` — M -7,161 86×125 · D -10,193 126×184
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:106px; · Phone: width:72px; z-index:1
              - computed(M): zIndex:1; transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:30, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:20, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-ibvrzo` — M 67,185 52×75 · D 99,228 79×114
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:65px; · Phone: width:43px
              - computed(M): transform:matrix(0.990268, -0.139173, 0.139173, 0.990268, 0, 0)
              - fx: appear(on load, optimized): {rotate:-18, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-o82a87` — M 115,137 5×172 · D 171,199 302×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px; · Phone: z-index:10
              - computed(M): zIndex:10
              - **Lantern** _frame_ `.framer-rol0sr` — M 101,135 33×46 · D 289,195 67×94
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:26px; z-index:10
                - computed(M): zIndex:10; transform:matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
          - **Couple's names** _component: Names_ `.framer-12sak8l-container` — M 130,118 120×166 · D 483,179 473×212
            - css: height:auto; position:relative; width:1px
            - props: Name 1=Gurjot; Name 2=Hineet; Variant=Desktop
          - **Lanterns** _frame_ `.framer-1dfro0d` — M 260,115 130×172 · D 967,199 473×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: padding:0px 0px 0px 10px; z-index:1
            - computed(M): zIndex:1; mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-12zgpgn` — M 267,232 38×57 · D 962,239 63×92
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:33px; z-index:10
              - computed(M): zIndex:10; transform:matrix(0.994522, 0.104528, -0.104528, 0.994522, 0, 0)
              - fx: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=60% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:6} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=60% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-19rsnzr` — M 294,194 72×98 · D 1008,236 76×98
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:54px
              - computed(M): transform:matrix(0.97437, -0.224951, 0.224951, 0.97437, 0, 0)
              - fx: appear(on load, optimized): {rotate:12, y:300} -> {rotate:17} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:12, y:300} -> {rotate:-13} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=70% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-1koplol` — M 357,115 16×172 · D 1073,199 261×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-1o0c3jc` — M 347,113 36×52 · D 1172,196 63×92
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:30px
                - computed(M): transform:matrix(0.992546, -0.121869, 0.121869, 0.992546, 0, 0)
                - fx: appear(on load, optimized): {rotate:-10, y:400} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=70% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-1i131fo` — M 371,258 20×29 · D 1324,193 126×184
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:106px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=50% offset=0 adjustPosition=False
        - **Lanterns** _frame_ `.framer-1jhcdmk` — M 0,481 390×176 · D 0,391 1440×218
          - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%
          - **Lantern stack** _frame_ `.framer-1cgnr9k` — M 0,481 195×176 · D 0,391 615×218
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: padding:0px 0px 0px 10px; z-index:0
            - computed(M): zIndex:0; mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-x5jjj1` — M 7,601 38×57 · D -5,454 63×92
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:33px
              - computed(M): transform:matrix(0.994522, 0.104528, -0.104528, 0.994522, 0, 0)
              - fx: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=60% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:6} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=60% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-htuyps` — M 37,477 120×183 · D 42,451 76×98
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:108px
              - computed(M): transform:matrix(0.997564, -0.0697565, 0.0697565, 0.997564, 0, 0)
              - fx: appear(on load, optimized): {rotate:12, y:300} -> {rotate:17} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:12, y:300} -> {rotate:-4} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=70% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-cbvlx4` — M 149,628 20×29 · D 96,408 126×184
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:106px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-17j7odg` — M 166,628 20×29 · D 199,384 160×233
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:134px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=50% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-3m8uz` — M 185,485 10×172 · D 346,414 269×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-18fnh8h` — M 162,483 36×52 · D 557,411 63×92
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:30px
                - computed(M): transform:matrix(0.992546, -0.121869, 0.121869, 0.992546, 0, 0)
                - fx: appear(on load, optimized): {rotate:-10, y:500} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=70% offset=0 adjustPosition=False
          - **Lantern stack** _frame_ `.framer-j2l70a` — M 205,483 185×172 · D 625,414 815×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px 0px 0px 200px; position:relative; width:1px; · Phone: padding:0px
            - computed(M): mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-3evm4m` — M 198,506 86×125 · D 817,431 94×137
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:79px; · Phone: width:72px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:30, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:20, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-13j4tqt` — M 272,531 52×75 · D 899,461 55×79
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:45px; · Phone: width:43px
              - computed(M): transform:matrix(0.990268, -0.139173, 0.139173, 0.990268, 0, 0)
              - fx: appear(on load, optimized): {rotate:-18, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:-18, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=52% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-1422e43` — M 320,483 70×172 · D 949,414 491×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-1nl5ta8` — M 286,481 23×32 · D 1054,410 67×94
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:18px
                - computed(M): transform:matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-tmr14` — M 313,481 33×46 · D 1117,410 67×94
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:26px
                - computed(M): transform:matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-w83wr5` — M 351,482 36×55 · D 1184,412 99×153
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:91px; · Phone: width:33px
                - computed(M): transform:matrix(0.99863, 0.052336, -0.052336, 0.99863, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:3} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-zac4c7` — M 391,480 35×47 · D 1282,410 52×71
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:39px; · Phone: width:26px
                - computed(M): transform:matrix(0.97437, -0.224951, 0.224951, 0.97437, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:-13} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
        - **Lanterns** _frame_ `.framer-1lxxfqc` — M 0,657 390×172 · D 0,609 1440×343
          - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%
          - **Lantern stack** _frame_ `.framer-1et7ewo` — M 0,657 195×172 · D 0,609 715×343
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: padding:0px 0px 0px 10px; z-index:0
            - computed(M): zIndex:0; mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-bcn6j0` — M 8,800 20×29 · D -20,597 251×366
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:211px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0); mixBlendMode:hard-light
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=55% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-9v7xcj` — M 24,773 38×57 · D 206,734 63×92
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:33px
              - computed(M): transform:matrix(0.994522, 0.104528, -0.104528, 0.994522, 0, 0)
              - fx: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=60% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:6} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=60% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-1yq1r58` — M 48,707 95×128 · D 253,731 76×98
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:71px
              - computed(M): transform:matrix(0.97437, -0.224951, 0.224951, 0.97437, 0, 0)
              - fx: appear(on load, optimized): {rotate:12, y:300} -> {rotate:17} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=47% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:12, y:300} -> {rotate:-13} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=47% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-uet40a` — M 129,800 20×29 · D 307,688 126×184
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:106px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=50% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-10t54w3` — M 148,657 47×172 · D 423,694 292×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px 0px 0px 30px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-1kwbnch` — M 174,655 44×64 · D 448,691 63×92
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:37px
                - computed(M): transform:matrix(0.992546, -0.121869, 0.121869, 0.992546, 0, 0)
                - fx: appear(on load, optimized): {rotate:-10, y:400} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=70% offset=0 adjustPosition=False
                - fx on Phone: appear(on load, optimized): {rotate:-10, y:400} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=50% offset=0 adjustPosition=False
          - **Lantern stack** _frame_ `.framer-11pt29p` — M 205,657 185×172 · D 725,694 715×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: 
            - computed(M): mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-17u69ng` — M 200,701 57×83 · D 717,712 94×137
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:79px; · Phone: width:48px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0); mixBlendMode:hard-light
              - fx: appear(on load, optimized): {rotate:30, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:20, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=55% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-vhcae2` — M 248,705 52×75 · D 799,741 55×79
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:45px; · Phone: width:43px
              - computed(M): transform:matrix(0.990268, -0.139173, 0.139173, 0.990268, 0, 0)
              - fx: appear(on load, optimized): {rotate:-18, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-1qjbdig` — M 296,657 94×172 · D 849,694 591×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-1hef9ln` — M 242,654 35×48 · D 951,690 67×94
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:27px
                - computed(M): transform:matrix(0.981627, 0.190809, -0.190809, 0.981627, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:-10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=70% offset=0 adjustPosition=False
                - fx on Phone: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:11} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=60% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-a39442` — M 279,655 33×46 · D 1014,690 67×94
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:26px
                - computed(M): transform:matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-1xqvxzg` — M 315,654 93×144 · D 1081,692 94×146
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:87px; · Phone: width:86px
                - computed(M): transform:matrix(0.99863, 0.052336, -0.052336, 0.99863, 0, 0); mixBlendMode:hard-light
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:3} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=50% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-nmb3go` — M 410,654 35×47 · D 1156,681 200×270
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:149px; · Phone: width:26px
                - computed(M): transform:matrix(0.97437, -0.224951, 0.224951, 0.97437, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:-13} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=45% offset=0 adjustPosition=False
        - **Lanterns** _frame_ `.framer-kurnvj` — M 0,829 390×172 · D 0,952 1440×218
          - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%
          - **Lantern stack** _frame_ `.framer-12acrfk` — M 0,829 195×172 · D 0,952 715×218
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: padding:0px 0px 0px 10px; z-index:0
            - computed(M): zIndex:0; mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-9ckn8` — M 7,945 38×57 · D -5,1015 63×92
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:33px
              - computed(M): transform:matrix(0.994522, 0.104528, -0.104528, 0.994522, 0, 0)
              - fx: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:6} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=65% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-6yji6a` — M 41,972 20×29 · D 43,969 126×184
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:106px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-wrcv5i` — M 58,972 20×29 · D 146,945 160×233
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:134px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0); mixBlendMode:hard-light
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-1i6ghyn` — M 68,908 72×98 · D 282,1012 76×98
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:54px
              - computed(M): transform:matrix(0.97437, -0.224951, 0.224951, 0.97437, 0, 0)
              - fx: appear(on load, optimized): {rotate:12, y:300} -> {rotate:17} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=55% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:12, y:300} -> {rotate:-13} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=55% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-15as6vj` — M 131,829 64×172 · D 346,975 369×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-1omcvhu` — M 152,828 23×33 · D 499,972 63×92
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:19px
                - computed(M): transform:matrix(0.992546, -0.121869, 0.121869, 0.992546, 0, 0); mixBlendMode:hard-light
                - fx: appear(on load, optimized): {rotate:-10, y:400} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=58% offset=0 adjustPosition=False
          - **Lantern stack** _frame_ `.framer-jrwxnt` — M 205,829 185×172 · D 725,975 715×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: 
            - computed(M): mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-6ko2p1` — M 198,852 86×125 · D 717,992 94×137
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:79px; · Phone: width:72px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:30, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:20, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-25f91o` — M 272,877 52×75 · D 799,1021 55×79
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:45px; · Phone: width:43px
              - computed(M): transform:matrix(0.990268, -0.139173, 0.139173, 0.990268, 0, 0)
              - fx: appear(on load, optimized): {rotate:-18, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-n6hya5` — M 320,829 70×172 · D 849,975 591×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-1jyix3g` — M 262,824 79×110 · D 1004,971 67×94
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:62px
                - computed(M): transform:matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=55% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-5fysbd` — M 339,827 33×46 · D 1067,971 67×94
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:26px
                - computed(M): transform:matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-xb97p3` — M 375,827 33×46 · D 1125,968 115×162
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:91px; · Phone: width:26px
                - computed(M): transform:matrix(0.984808, -0.173648, 0.173648, 0.984808, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:-10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=65% offset=0 adjustPosition=False
                - fx on Tablet: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:8} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=65% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-1pxyrv6` — M 410,826 35×47 · D 1232,971 52×71
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:39px; · Phone: width:26px
                - computed(M): transform:matrix(0.97437, -0.224951, 0.224951, 0.97437, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:-13} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
        - **Lanterns** _frame_ `.framer-16g49cj` — M 0,1001 390×172 · D 0,1170 1440×172
          - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%
          - **Lantern stack** _frame_ `.framer-1dkwhh3` — M 0,1001 225×172 · D 0,1170 715×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: padding:0px 70px 0px 0px; z-index:0
            - computed(M): zIndex:0; mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-1bvasnt` — M -3,1117 38×57 · D -5,1210 63×92
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:33px
              - computed(M): transform:matrix(0.994522, 0.104528, -0.104528, 0.994522, 0, 0)
              - fx: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=65% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:-20, y:200} -> {rotate:6} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=70% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-1q4f7d1` — M 31,1144 20×29 · D 43,1164 126×184
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:106px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-148pu9o` — M 48,1144 20×29 · D 155,1224 44×64
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:37px; · Phone: width:17px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=60% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:20, y:200} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=70% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-191ooig` — M 67,1001 57×172 · D 196,1170 466×172
              - css: display:flex; flex-direction:row; gap:10px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-1nkzy3q` — M 78,999 36×52 · D 397,1167 63×92
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:30px
                - computed(M): transform:matrix(0.992546, -0.121869, 0.121869, 0.992546, 0, 0)
                - fx: appear(on load, optimized): {rotate:-10, y:400} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=44% offset=0 adjustPosition=False
                - fx on Phone: appear(on load, optimized): {rotate:-10, y:400} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=58% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-ifif3v` — M 119,1119 42×56 · D 651,1207 76×98
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:31px
              - computed(M): transform:matrix(0.97437, -0.224951, 0.224951, 0.97437, 0, 0)
              - fx: appear(on load, optimized): {rotate:12, y:300} -> {rotate:17} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=48% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:12, y:300} -> {rotate:-13} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=60% offset=0 adjustPosition=False
          - **Lantern stack** _frame_ `.framer-yka29v` — M 235,1001 155×172 · D 725,1170 715×172
            - css: display:flex; flex-direction:row; gap:0px; height:min-content; padding:0px; position:relative; width:1px; · Phone: 
            - computed(M): mixBlendMode:hard-light
            - **Lantern** _frame_ `.framer-1bkcb3i` — M 228,997 86×125 · D 717,1166 94×137
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:79px; · Phone: width:72px
              - computed(M): transform:matrix(0.992546, 0.121869, -0.121869, 0.992546, 0, 0)
              - fx: appear(on load, optimized): {rotate:30, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=70% offset=0 adjustPosition=False
              - fx on Phone: appear(on load, optimized): {rotate:20, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=50% offset=0 adjustPosition=False
            - **Lantern** _frame_ `.framer-184m994` — M 302,998 52×75 · D 799,1167 55×79
              - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:45px; · Phone: width:43px
              - computed(M): transform:matrix(0.990268, -0.139173, 0.139173, 0.990268, 0, 0)
              - fx: appear(on load, optimized): {rotate:-18, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
              - fx: parallax: speed=40% offset=0 adjustPosition=False
            - **(unnamed)** _frame_ `.framer-zsestg` — M 350,1001 40×172 · D 849,1170 591×172
              - css: display:flex; flex-direction:row; gap:46px; height:172px; padding:0px; position:relative; width:1px
              - **Lantern** _frame_ `.framer-19reytl` — M 224,998 37×48 · D 958,1164 75×97
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:26px
                - computed(M): transform:matrix(0.961262, -0.275637, 0.275637, 0.961262, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:-16} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=57% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-kda42m` — M 154,999 33×46 · D 1060,1166 67×94
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:53px; · Phone: width:26px
                - computed(M): transform:matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-hl259b` — M 271,984 270×373 · D 1160,1167 39×49
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:26px; · Phone: width:209px
                - computed(M): transform:matrix(0.981627, 0.190809, -0.190809, 0.981627, 0, 0); mixBlendMode:hard-light
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:21} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=40% offset=0 adjustPosition=False
                - fx on Phone: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:11} [type=spring duration=5.2 bounce=0.2 delay=0] | parallax: speed=70% offset=0 adjustPosition=False
              - **Lantern** _frame_ `.framer-14kz8zu` — M 554,999 30×45 · D 1232,1166 95×141
                - css: aspect-ratio:0.6150537306262601 / 1; height:auto; position:relative; width:82px; · Phone: width:26px
                - computed(M): transform:matrix(0.994522, 0.104528, -0.104528, 0.994522, 0, 0)
                - fx: appear(on load, optimized): {rotate:-17, y:100} -> {rotate:6} [type=spring duration=5.2 bounce=0.2 delay=0]
                - fx: parallax: speed=65% offset=0 adjustPosition=False
        - **Invite** _frame_ `.framer-1kzea4u` — M 0,1173 390×1687 · D 0,1342 1440×1953
          - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:349px 0px 100px 0px; position:relative; width:100%; · Phone: padding:580px 0px 0px 0px
          - computed(M): overflow:clip
          - **Mantra** _component: Mantra 2_ `.framer-ru9tu5-container` — M 133,1753 124×68 · D 658,1691 124×68
            - css: height:auto; position:relative; width:124px
            - props: Mantra=ੴ ਸਤਿ ਨਾਮੁ ਕਰਤਾ ਪੁਰਖੁ ਨਿਰਭਉ ਨਿਰਵੈਰੁ…
          - **Ganesha ji** _image_ `.framer-1pczx6c` — M 128,1830 134×134 · D 637,1769 166×166
            - css: aspect-ratio:1 / 1; height:auto; position:relative; width:166px; · Phone: width:134px
            - asset: `assets/images/uGHncfJq3tUQqa9fsqp6EyVhXc.png` (1024×1536, fit fill)
          - **Family names** _component: Family names_ `.framer-n4lt5p-container` — M 0,1974 390×206 · D 0,1945 1440×256
            - css: height:auto; position:relative; width:100%
            - props: Blessing of=With the heavenly blessings of ; Grandparents=Smt. Seema Bajaj W/o Late Sh. Rajesh Singh; Parents=Mrs. Vandana & Kishore Singh; Variant=Desktop + tablet
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
          - **Middle text** _frame_ `.framer-hpym9t` — M 0,2190 390×163 · D 0,2211 1440×116
            - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%; · Phone: height:163px
            - computed(M): overflow:clip
            - **INVITE** _text_ `.framer-16b0rvc` — M 66,2214 258×116 · D 559,2211 323×116
              - css: height:116px; position:relative; width:auto
              - text: “INVITE” — font(M): Cormorant Infant 80px/96px w400 ls normal #e6d2ff — font(D): Cormorant Infant 100px/70px w400 ls normal #e6d2ff
          - **Join us** _component: Join us_ `.framer-5w0wq-container` — M -28,2363 446×31 · D 497,2337 446×31
            - css: height:31px; position:relative; width:446px
            - props: Variant=Desktop; Join us=You to join us in the wedding celebrations of
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
          - **Couple's names 2** _component: Couple's names 2_ `.framer-1uqneky-container` — M 0,2404 390×265 · D 0,2378 1440×598
            - css: height:auto; position:relative; width:100%
            - props: Name 2=Hineet; Name 1=Gurjot; Variant=Desktop + tablet
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
          - **Family names 2** _component: Parent's names_ `.framer-1mxezyg-container` — M 0,2679 390×180 · D 0,2985 1440×210
            - css: height:auto; position:relative; width:100%
            - props: Relation=Daughter of; Parents=Mrs. Manisha & Ajay Arora; Variant=Desktop + tablet
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
        - **Events** _frame_ `.framer-19u04qf` — M 0,2859 390×3945 · D 0,3295 1440×1657
          - css: display:flex; flex-direction:row; gap:50px 10px; height:min-content; padding:0px; position:relative; width:100%; · Phone: gap:75px 10px; z-index:2
          - computed(M): zIndex:2
          - **Event Card** _component: Event Card_ `.framer-1jp38rp-container` — M -93,2859 577×595 · D 235,3295 480×519
            - css: height:519px; position:relative; width:480px; · Phone: height:auto; width:577px
            - props: Event=Mehendi; Time=9pm Onwards; Date=Monday, 4th Feb 2026; Venue=W Resort, Goa; Variant=Event Card - Desktop; Image=assets/images/Hqp19sry3DdwTtTbTv2gEMe5t20.png
            - props by breakpoint: {"Tablet": {"variant": "Tablet"}, "Phone": {"variant": "Event Card - Phone"}}
          - **Event Card** _component: Event Card_ `.framer-7kwv0-container` — M -93,3529 577×595 · D 725,3295 480×519
            - css: height:519px; position:relative; width:480px; · Phone: height:auto; width:577px
            - props: Event=Haldi; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Variant=Event Card - Desktop; Image=assets/images/K9zXod95Wrluc03jEnUcJtpsOdU.png
            - props by breakpoint: {"Tablet": {"variant": "Tablet"}, "Phone": {"variant": "Event Card - Phone"}}
          - **Event Card** _component: Event Card_ `.framer-110lb3g-container` — M -93,4199 577×595 · D 235,3864 480×519
            - css: height:519px; position:relative; width:480px; · Phone: height:auto; width:577px
            - props: Event=Cocktail; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=JW Mariott, Mussoorie; Variant=Event Card - Desktop; Image=assets/images/h7sJuMqjPfzWI1l6hGcwGXuMWA.png
            - props by breakpoint: {"Tablet": {"variant": "Tablet"}, "Phone": {"variant": "Event Card - Phone"}}
          - **Event Card** _component: Event Card_ `.framer-p0b0cl-container` — M -93,4869 577×595 · D 725,3864 480×519
            - css: height:519px; position:relative; width:480px; · Phone: height:auto; width:577px
            - props: Event=Pre-wedding; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Variant=Event Card - Desktop; Image=assets/images/BkwbwIfolLqYWa1u9mm168cHs.png
            - props by breakpoint: {"Tablet": {"variant": "Tablet"}, "Phone": {"variant": "Event Card - Phone"}}
          - **Event Card** _component: Event Card_ `.framer-re15x2-container` — M -93,5539 577×595 · D 235,4433 480×519
            - css: height:519px; position:relative; width:480px; · Phone: height:auto; width:577px
            - props: Event=Anand Karaj; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Variant=Event Card - Desktop; Image=assets/images/LAq7ikMXO2kR1yUiEj44PKUSMy4.png
            - props by breakpoint: {"Tablet": {"variant": "Tablet"}, "Phone": {"variant": "Event Card - Phone"}}
          - **Event Card** _component: Event Card_ `.framer-12epw4h-container` — M -93,6209 577×595 · D 725,4433 480×519
            - css: height:519px; position:relative; width:480px; · Phone: height:auto; width:577px
            - props: Event=Reception; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Variant=Event Card - Desktop; Image=assets/images/Y8frmGz0CqAJLK8Glu5ZGGVYaw.png
            - props by breakpoint: {"Tablet": {"variant": "Tablet"}, "Phone": {"variant": "Event Card - Phone"}}
        - **CTA 1 - Location** _frame_ `.framer-2d95wn` — M 0,6804 390×1067 · D 0,4952 1440×768
          - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px; position:relative; width:100%; · Phone: padding:61px 0px 61px 0px; z-index:2
          - computed(M): zIndex:2; overflow:clip
          - **Google Maps link** _component: See the route_ `.framer-1d00x1n-container` — M -247,6865 884×945 · D 361,4952 718×768
            - css: height:768px; position:relative; width:718px; · Phone: height:945px; width:884px
            - props: Location=https://maps.app.goo.gl/KkbUf2f8FMicTXxDA; Variant=Desktop
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
    - **Section 2** _frame_ `.framer-1oqiz19` — M 0,7871 390×2742 · D 0,5720 1440×2912
      - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%; · Phone: height:2742px; z-index:0
      - computed(M): zIndex:0; overflow:clip
      - **Structure** _frame_ `.framer-1vzzu3z` — M 0,7871 390×947 · D 0,5720 1440×1039
        - css: display:flex; flex-direction:column; gap:10px; height:1039px; padding:0px; position:relative; width:100%; z-index:2; · Phone: height:min-content
        - computed(M): zIndex:2; overflow:clip
        - **Window display** _image_ `.framer-1gii67e` — M 0,7871 390×947 · D 0,5720 1440×1039
          - css: display:flex; flex-direction:column; gap:10px; height:1px; padding:0px; position:relative; width:100%; z-index:2; · Phone: height:947px
          - computed(M): zIndex:2
          - asset: `assets/images/74reY2Vpn1YIv8KL8jTK3LIUxg.png` (1349×1158, fit stretch, pos center center)
          - **Meet the bride & groom** _frame_ `.framer-1vc6inr` — M 0,7871 390×246 · D 0,5720 1440×351
            - css: display:flex; flex-direction:column; gap:58px; height:min-content; padding:176px 0px 0px 0px; position:relative; width:100%; z-index:10; · Phone: gap:48px; padding:97px 0px 0px 0px
            - computed(M): zIndex:10
            - **(unnamed)** _frame_ `.framer-ipuow5` — M 0,7968 390×8 · D 0,5896 1440×12
              - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%
              - **MEET THE** _text_ `.framer-9uliwa` — M 147,7968 97×8 · D 647,5896 145×12
                - css: height:auto; position:relative; width:auto
                - text: “ MEET THE” — font(M): Cormorant Upright 20px/8.02px w400 ls normal #eeff08 — font(D): Cormorant Upright 30px/12.03px w400 ls normal #eeff08
            - **(unnamed)** _frame_ `.framer-19vsgb0` — M 0,8024 390×93 · D 0,5966 1440×105
              - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%
              - **Bride** _text_ `.framer-1s0982d` — M 114,8024 162×24 · D 619,5966 202×30
                - css: height:auto; position:relative; width:auto
                - text: “Bride” — font(M): Cormorant Upright 80px/24.08px w400 ls normal #eb3db9 — font(D): Cormorant Upright 100px/30.1px w400 ls normal #eb3db9
              - **&** _text_ `.framer-1hglkv1` — M 139,8048 113×45 · D 664,5996 113×45
                - css: height:auto; position:relative; width:auto
                - text: “&” — font(M): Cormorant Upright 150px/45.15px w400 ls normal #ffc581
              - **Groom** _text_ `.framer-87vspq` — M 90,8093 209×24 · D 589,6041 261×30
                - css: height:auto; position:relative; width:auto
                - text: “Groom” — font(M): Cormorant Upright 80px/24.08px w400 ls normal #ff1100 — font(D): Cormorant Upright 100px/30.1px w400 ls normal #ff1100
      - **The wall** _image_ `.framer-1gw347c` — M 0,8818 390×1795 · D 0,6759 1440×1873
        - css: display:flex; flex-direction:column; gap:0px; height:1873px; padding:0px 0px 200px 0px; position:relative; width:100%; z-index:0; · Phone: height:1795px
        - computed(M): zIndex:0; overflow:clip
        - asset: `assets/images/vmiHxRiVTiLBELBYKuhh4QTUn4.png` (1349×2021, fit fill)
        - **Pattern image** _image_ `.framer-110tih5` — M 0,8818 390×1795 · D 0,6759 1440×1873
          - css: display:flex; flex-direction:column; gap:67px; height:100%; left:calc(50.00000000000002% - 100% / 2); padding:170px 300px 170px 300px; position:absolute; top:0px; width:100%; z-index:0; · Phone: padding:170px 40px 170px 40px
          - computed(M): position:absolute; top:0px; zIndex:0; opacity:0.52
          - asset: `assets/images/trrcGmnZNE98GqZNMGRxrszIfs.png` (1349×2024, fit fill)
        - **Message** _frame_ `.framer-1ordpv5` — M 0,8818 390×614 · D 0,6759 1440×612
          - css: display:flex; flex-direction:column; gap:67px; height:min-content; padding:128px 300px 95px 300px; position:relative; width:100%; z-index:2; · Phone: padding:86px 40px 73px 40px
          - computed(M): zIndex:2
          - **Content** _frame_ `.framer-1decznc` — M 40,8904 310×455 · D 300,6887 840×389
            - css: display:flex; flex-direction:column; gap:52px; height:min-content; padding:0px; position:relative; width:100%; z-index:1
            - computed(M): zIndex:1; mixBlendMode:multiply
            - **Title** _text_ `.framer-1frc5h6` — M 40,8904 310×106 · D 300,6887 840×40
              - css: height:auto; position:relative; width:100%
              - text: “A message from the couple” — font(M): Cormorant Upright 53px/53.053px w400 ls normal #ffffff — font(D): Cormorant Upright 40px/40.04px w400 ls normal #ffffff
            - **Message** _component: Message_ `.framer-19wgm5q-container` — M 40,9062 310×297 · D 300,6979 840×297
              - css: height:297px; position:relative; width:100%
              - props: Message=We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and has touched us both deeply. We would like to take this opportunity to thank everyone most sincerely for their kindness.We are looking forward to see you at the wedding.; Variant=Desktop + tablet
              - props by breakpoint: {"Phone": {"variant": "Phone"}}
        - **Slideshow** _code-component: Slideshow_ `.framer-eijtwo-container` — M 0,9432 390×528 · D 0,7371 1440×588
          - css: height:588px; position:relative; width:100%; z-index:4; · Phone: height:528px
          - computed(M): zIndex:4
          - props: Align=center; Arrows={"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 10, "arrowPadding": 20, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight":…; Auto Play=True; Radius=0; Direction=left; Draggable=True; Effects={"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}; Clipping={"fadeAlpha": 0, "fadeContent": false, "fadeInset": 0, "fadeWidth": 25, "overflow": false}; Gap=10; Interval=3; Items=3; Padding=47; paddingBottom=47; paddingLeft=47; paddingPerSide=False; paddingRight=47; paddingTop=47; Dots={"dotsActiveOpacity": 1, "dotsBackground": "rgba(0, 0, 0, 0.2)", "dotsBlur": 0, "dotsFill": "rgb(255, 255, 255)", "dotsGap": 10, "dotsInset"…; Content=[{"$expr": "_jsx(Image1,{background:{alt:\"\",fit:\"fill\",intrinsicHeight:671.5,intrinsicWidth:540,pixelHeight:1350,pixelWidth:1080,sizes:\…; Curre
          - props by breakpoint: {"Tablet": {"arrowOptions": {"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 10, "arrowPadding": 20, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight": 0, "arrowPaddingTop": 0, "arrowPosition": "auto", "arrowRadius": 40, "arrowShouldFadeIn": false, "arrowShouldSpace": true, "arrowSi
        - **CTA 2 - WhatsApp** _frame_ `.framer-anw3ly` — M 0,9960 390×651 · D 0,7959 1440×606
          - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:50px 0px 0px 0px; position:relative; width:100%; z-index:3; · Phone: padding:95px 0px 0px 0px; z-index:1
          - computed(M): zIndex:1; overflow:clip
          - **WhatsApp link** _component: WhatsApp link_ `.framer-1d3x6a8-container` — M -83,10055 556×556 · D 442,8009 556×556
            - css: height:556px; position:relative; width:556px
            - props: WhatsApp=https://wa.me/91XXXXXXXXXX
    - **Section 3** _image_ `.framer-9rdrbw` — M 0,10613 390×2669 · D 0,8632 1440×1502
      - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:200px 0px 0px 0px; position:relative; width:100%; · Phone: gap:0px; padding:150px 0px 0px 0px
      - computed(M): overflow:clip
      - asset: `assets/images/oF4EOl0T8L2z0USZyrooFg4yvUo.png` (1344×1784, fit fill)
      - **Things to know - Title** _frame_ `.framer-14t4phh` — M 0,10763 390×294 · D 0,8832 1440×368
        - css: display:flex; flex-direction:column; gap:33px; height:368px; padding:0px; position:relative; width:100%; · Phone: gap:0px; height:min-content; padding:0px 40px 0px 40px; z-index:2
        - computed(M): zIndex:2
        - **Thing to know** _text_ `.framer-1ydzqff` — M 40,10763 310×153 · D 432,8776 576×224
          - css: height:224px; position:relative; width:100%; · Phone: height:153px
          - text: “Things to know” — font(M): Cormorant Infant 60px/66px w400 ls normal #e6d2ff — font(D): Cormorant Infant 100px/110px w400 ls normal #e6d2ff
        - **Message** _text_ `.framer-1ud4ix5` — M 40,10916 310×141 · D 295,9033 850×224
          - css: height:224px; position:relative; width:100%; · Phone: height:141px
          - text: “To help you feel at ease and enjoy every moment of the celebrations, we’ve gathered a few thoughtful details we’d love for you to know before the big day.” — font(M): Cormorant Infant 20px/22px w400 ls normal #e6d2ff — font(D): Cormorant Infant 30px/33px w400 ls normal #e6d2ff
      - **Information** _frame_ `.framer-1c1ne6u` — M 0,11057 390×1256 · D 0,9210 1440×141
        - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%; · Phone: flex-direction:column; gap:204px; padding:80px 0px 0px 0px; z-index:2
        - computed(M): zIndex:2
        - **Thing to know - Info** _component: Thing to know - Info_ `.framer-14xamrw-container` — M 79,11137 233×141 · D 239,9210 233×141
          - css: height:141px; position:relative; width:233px
          - props: Info=While posting photos on social media please use the hashtag - #BadriKiDulhania; Title=Hashtag; Icon=assets/images/v9jhccrgysVwRTdG4f3mxuVOOz0.png; Variant=Desktop
          - props by breakpoint: {"Phone": {"variant": "Phone"}}
        - **Thing to know - Info** _component: Thing to know - Info_ `.framer-1cgt7x5-container` — M 79,11482 233×141 · D 482,9210 233×141
          - css: height:141px; position:relative; width:233px
          - props: Info=It will be mostly cloudy with temperature reaching up to 22 degrees at the venue; Title=Weather; Icon=assets/images/9dYO8hkwMMVI342dnInQ8krMc.png; Variant=Desktop
          - props by breakpoint: {"Phone": {"variant": "Phone"}}
        - **Thing to know - Info** _component: Thing to know - Info_ `.framer-pgpzur-container` — M 79,11827 233×141 · D 725,9210 233×141
          - css: height:141px; position:relative; width:233px
          - props: Info=We recommend the nearby lodge called VEGA near the venue for the staff members; Title=Staff; Icon=assets/images/wZIvJqhyfz1r9yBcRoELP1gcVOY.png; Variant=Desktop
          - props by breakpoint: {"Phone": {"variant": "Phone"}}
        - **Thing to know - Info** _component: Thing to know - Info_ `.framer-fhq4o-container` — M 79,12172 233×141 · D 968,9210 233×141
          - css: height:141px; position:relative; width:233px
          - props: Info=Valet parking for all our guests will be available at the venue; Title=Parking; Icon=assets/images/JMNW65TcFnbnqk7tvvcKTE1FFY.png; Variant=Desktop
          - props by breakpoint: {"Phone": {"variant": "Phone"}}
      - **Moon** _frame_ `.framer-ian1aa` — M 0,12313 390×969 · D 0,9361 1440×773
        - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:150px 0px 100px 0px; position:relative; width:100%; · Phone: padding:180px 0px 0px 0px; z-index:2
        - computed(M): zIndex:2; overflow:clip
        - **Moon** _component: Moon_ `.framer-1kuhfif-container` — M -182,12493 755×789 · D 470,9511 500×523
          - css: height:523px; position:relative; width:500px; · Phone: height:789px; width:755px
          - props: Instagram=https://www.instagram.com/missingpieceinvites/; Variant=Desktop
          - props by breakpoint: {"Phone": {"variant": "Phone"}}
    - **Section 4** _frame_ `.framer-17bwebu` — M 0,13282 390×1447 · D 0,10134 1440×1682
      - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%
      - **Window display** _image_ `.framer-m2soh` — M 0,13282 390×941 · D 0,10134 1440×1079
        - css: display:flex; flex-direction:column; gap:10px; height:1079px; padding:0px; position:relative; width:100%; · Phone: height:941px
        - asset: `assets/images/wYUMC2CMHthH4EodL4wpVx5k7s.png` (1349×1160, fit stretch, pos center center)
        - **Meet the bride & groom** _frame_ `.framer-hhf4ca` — M 0,13282 390×206 · D 0,10134 1440×330
          - css: display:flex; flex-direction:column; gap:58px; height:min-content; padding:225px 0px 0px 0px; position:relative; width:100%; z-index:10; · Phone: gap:48px; padding:140px 0px 0px 0px
          - computed(M): zIndex:10
          - **Couple's names 3** _component: Couple's name_ `.framer-1nekdeq-container` — M 0,13422 390×66 · D 0,10359 1440×105
            - css: height:auto; position:relative; width:100%
            - props: and=&; Name 2=Hineet; Name 1=Gurjot; Variant=Desktop
            - props by breakpoint: {"Tablet": {"variant": "Phone"}, "Phone": {"variant": "Phone"}}
      - **Footer** _image_ `.framer-qh32vh` — M 0,14223 390×506 · D 0,11213 1440×603
        - css: display:flex; flex-direction:column; gap:0px; height:603px; padding:0px 0px 200px 0px; position:relative; width:100%; · Phone: height:506px
        - computed(M): overflow:clip
        - asset: `assets/images/RttAsgUe3QcIagbPWF96SYxFYE.png` (1336×624, fit fill)
        - **Content** _frame_ `.framer-vb3nwr` — M 0,14223 390×469 · D 0,11213 1440×429
          - css: display:flex; flex-direction:column; gap:67px; height:min-content; padding:128px 300px 95px 300px; position:relative; width:100%; z-index:2; · Phone: padding:86px 40px 73px 40px
          - computed(M): zIndex:2
          - **(unnamed)** _frame_ `.framer-13gzhwd` — M 40,14309 310×310 · D 300,11341 840×206
            - css: display:flex; flex-direction:column; gap:39px; height:min-content; padding:0px; position:relative; width:100%; z-index:1
            - computed(M): zIndex:1; mixBlendMode:multiply
            - **Heading + Timer** _frame_ `.framer-q9jj96` — M 40,14309 310×181 · D 300,11341 840×77
              - css: display:flex; flex-direction:column; gap:3px; height:min-content; padding:0px; position:relative; width:100%; · Phone: gap:41px
              - **Title** _text_ `.framer-3bd5zc` — M 40,14309 310×106 · D 300,11341 840×40
                - css: height:auto; position:relative; width:100%
                - text: “The countdown begins” — font(M): Cormorant Upright 53px/53.053px w400 ls normal #ffffff — font(D): Cormorant Upright 40px/40.04px w400 ls normal #ffffff
              - **Countdown** _code-component: Countdown_ `.framer-1hnlqc0-container` — M 118,14456 155×34 · D 643,11384 155×34
                - css: height:auto; position:relative; width:auto
                - props: color=rgb(255, 255, 255); Date=2026-02-04T00:00:00.000Z; Style={"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "…; font={"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "34px", "fontStyle": "normal", "fontWeight": 5…; Label=rgb(255, 255, 255); UTC=0
            - **Family message** _component: Family message_ `.framer-18qffot-container` — M 40,14529 310×34 · D 511,11457 418×34
              - css: height:34px; position:relative; width:418px; · Phone: width:100%
              - props: Message=Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. 
            - **(unnamed)** _frame_ `.framer-dze41n` — M 40,14602 310×17 · D 300,11530 840×17
              - css: display:flex; flex-direction:row; gap:44px; height:min-content; padding:0px; position:relative; width:100%
              - computed(M): overflow:clip
              - **Copyright** _text_ `.framer-d78dkz` — M 140,14602 110×17 · D 665,11530 110×17
                - css: height:auto; position:relative; width:auto
                - text: “© Missing Piece 2025” — font(M): Cormorant Upright 14px/16.8px w400 ls normal #ffffff

## Components used (internal layer trees)

### withoutFramerUI — code · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/3lWC5qQj6ailNq1xi8Nk/VqW6syjtFFamEUs9cqgZ/Combined.js`
- `withoutFramerUI` code override (HOC): injects a <style> hiding `#__framer-badge-container` and the Framer editor bar. Not needed in a rebuild.

### Names — generated · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/3yvbhAq7vpwTJ8SVh3EV/qZbKQDWHIBwShHw262uG/RRPdHuubF.js`
- variants: Desktop (`f1eo2aSWc`), Tablet (`MfToGQZXh`), Phone (`d1AIOKNdp`)
- editable props: Name 1: String = “ABHISHEK”; Name 2: String = “KANIKA”
- uses: sharedStyle, sharedStyle1
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-1f78ego` — M 130,118 120×166 · D 483,179 473×212
    - fx: parallax: speed=70% offset=0 adjustPosition=False
    - **(unnamed)** _frame_ `.framer-wdsxhx` — M 95,118 190×37 · D 571,179 298×60
      - fx: appear(on load, optimized): {rotate:12, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0]
      - **(unnamed)** _text-fragment_ `.framer-styles` — M – · D –
        - text: “ABHISHEK”
    - **(unnamed)** _frame_ `.framer-1s58apk` — M 136,171 108×60 · D 629,255 182×60
      - fx: appear(on load, optimized): {rotate:15, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0]
      - **(unnamed)** _text-fragment_ `.framer-styles` — M – · D –
        - text: “WEDS”
    - **(unnamed)** _frame_ `.framer-sa86fl` — M 102,247 177×37 · D 581,331 277×60
      - fx: appear(on load, optimized): {rotate:-10, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0]
      - **(unnamed)** _text-fragment_ `.framer-styles` — M – · D –
        - text: “KANIKA”

### sharedStyle — generated · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/XUjJKbIIG3Lv1W2wHikk/zXsgrQrdQryG3SvCptj0/O_RrSeicO.js`

### sharedStyle1 — generated · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/FdO6lHAnGfQMMpyG6fAo/NulWipnDiurBisOkIiRg/rq8ScqC49.js`

### Parent's names — generated · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/44wt1XtjlcdHuuNLifwA/nzysrP2eaqq3q4SJjB45/JP1lk4ZGx.js`
- variants: Desktop + tablet (`z089AuR5l`), Phone (`wor1YeEME`)
- editable props: Relation: String = “Daughter of”; Parents: String = “Mrs. Reena & Mr. Kamal Mittal,”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + tablet** _frame_ `.framer-1ga6uwi` — M 0,2679 390×180 · D 0,2985 1440×210
    - computed(M): overflow:clip
    - **(unnamed)** _frame_ `.framer-ueptxf` — M 0,2711 390×50 · D 0,3017 1440×70
      - **Daughter of...** _text_ `.framer-1msl1i3` — M 0,2711 390×20 · D 0,3017 1440×30
        - text: “Daughter of / Daughter of” — font(M): Cormorant Upright 20px/20px w400 ls -1px #e6d2ff — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #e6d2ff
      - **Names** _text_ `.framer-1ojbndv` — M 0,2741 390×20 · D 0,3057 1440×30
        - text: “Mrs. Reena & Mr. Kamal Mittal, / Mrs. Reena & Mr. Kamal Mittal,” — font(M): Cormorant Upright 20px/20px w400 ls -1px #e6d2ff — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #e6d2ff
    - **You to join us in the wedding celebrations of** _text_ `.framer-1190sm8` — M 0,2807 390×20 · D 0,3133 1440×30
      - text: “On the following events / On the following events” — font(M): Cormorant Upright 20px/20px w400 ls -1px #e6d2ff — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #e6d2ff

### Couple's names 2 — generated · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/4QFS04K8sZ69QUOkjOhf/9YmZchsTokTXBFrVjHA4/TY5o_js_2.js`
- variants: Desktop + tablet (`GL0XiSXPn`), Phone (`UqNwCmL3c`)
- editable props: Name 1: String = “Abhishek”; Name 2: String = “Kanika”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + tablet** _frame_ `.framer-92bqda` — M 0,2404 390×265 · D 0,2378 1440×598
    - **Aaditya** _text_ `.framer-1xeng68` — M 106,2404 178×95 · D 530,2378 380×210
      - text: “Abhishek / Abhishek” — font(M): Cormorant Upright 70px/133.07px w400 ls normal #e6d2ff — font(D): Cormorant Upright 150px/285.15px w400 ls normal #e6d2ff
    - **&** _text_ `.framer-3lgz0f` — M 169,2514 53×77 · D 661,2603 117×172
      - text: “& / &” — font(M): Cormorant Upright 70px/77px w400 ls normal #e6d2ff — font(D): Cormorant Upright 156px/171.6px w400 ls normal #e6d2ff
    - **Veera** _text_ `.framer-2fhrb9` — M 101,2606 189×63 · D 518,2789 405×186
      - text: “Kanika / Kanika” — font(M): Cormorant 70px/42.07px w400 ls normal #e6d2ff — font(D): Cormorant 150px/90.15px w400 ls normal #e6d2ff

### WhatsApp link — generated · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/5kQWeZArOlOm6lvR36rv/M7rHPknZDhTzKRgoo1B4/dnS84hjFr.js`
- editable props: WhatsApp: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _image_ `.framer-1xtf5zg` — M -83,10055 556×556 · D 442,8009 556×556
    - asset: `assets/images/0OP0chhTYt5XIODuolhFrRLMEXI.png` (601×601, fit fill)
    - **Looking forward to see you** _text_ `.framer-1pkypk9` — M 46,10189 298×144 · D 571,8143 298×144
      - computed(M): position:absolute; top:134px; transform:matrix(1, 0, 0, 1, -149, 0)
      - text: “Looking forward to see you” — font(M): Cormorant Upright 60px/48px w400 ls normal #ffffff
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
    - **Click the link to RSVP** _text_ `.framer-17iwojs` — M 41,10365 308×21 · D 566,8319 308×21
      - computed(M): position:absolute; top:309.875px; transform:matrix(1, 0, 0, 1, -154, 0)
      - text: “Click the link to RSVP” — font(M): Cormorant 17.61px/21.132px w400 ls normal #ffffff
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
    - **WhatsApp Link** _image_ `.framer-1lbfqcp` — M 136,10392 119×119 · D 661,8346 119×119
      - computed(M): position:absolute; top:337px; transform:matrix(1, 0, 0, 1, -59.5, 0)
      - asset: `assets/images/nlWOMLIMhz1MNMSV0qDfTHbCJUc.png` (1024×1024, fit fill)
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
      - link: {'$ref': 'nJ7HcFiVz'}

### Join us — generated · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/8dmRZH4jzBdz22YaYDTb/iEbhcDN9TdT0ADz899vp/H6x490qUt.js`
- variants: Desktop (`lbFpX45R8`), Phone (`gVmLvzvWb`)
- editable props: Join us: String = “You to join us in the wedding celebrations of”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-5pzyu2` — M -28,2363 446×31 · D 497,2337 446×31
    - computed(M): overflow:clip
    - **You to join us...** _text_ `.framer-107dkvt` — M -27,2368 445×20 · D 498,2336 445×30
      - computed(M): position:absolute; top:14.875px; transform:matrix(1, 0, 0, 1, -222.5, -10)
      - text: “You to join us in the wedding celebrations of / You to join us in the wedding celebrations of” — font(M): Cormorant Upright 20px/20px w400 ls -1px #e6d2ff — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #e6d2ff
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translate(-50%, -50%) ${t}`'}

### Message — generated · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/f8BjxgIo5b3D6dhXBXqn/f9ZTijQdafWLFIso1f5A/TfVJaka8I.js`
- variants: Desktop + tablet (`uhz8VnBzv`), Phone (`S9MRRk9Jl`)
- editable props: Message: String = “We are both so delighted that you are able to join us in cel”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + tablet** _frame_ `.framer-2fnoyj` — M 40,9062 310×297 · D 300,6979 840×297
    - computed(M): overflow:clip
    - **Message** _text_ `.framer-u7ok4r` — M 40,9090 310×242 · D 300,7029 840×198

### Family message — generated · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/k7B31KQJqEouSDxbYVeZ/hH04fzBo4j7AzTSca064/DvdUC6gqM.js`
- editable props: Message: String = “Our families are excited that you are able to join us in cel”
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-133hv0k` — M 40,14529 310×34 · D 511,11457 418×34
    - **Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives.** _text_ `.framer-1rwre08` — M 70,14529 250×34 · D 541,11457 358×34
      - text: “Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. ” — font(M): Cormorant Upright 14px/16.8px w400 ls normal #ffffff

### See the route — generated · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/kNlTb1zZ0aJYJuJQZ7Fn/QQJJqMJgxroPlLStXXHo/jQWVylDLi.js`
- variants: Desktop (`fZ4Ix4Xet`), Phone (`lAXr04cRF`)
- editable props: Location: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _image_ `.framer-gk1ruy` — M -247,6865 884×945 · D 361,4952 718×768
    - asset: `assets/images/eJP5CWHTXk7vpBFwgKNnevhWwso.png` (1024×1024, fit stretch, pos center center)
    - **(unnamed)** _frame_ `.framer-1el3ec7` — M 110,7278 170×196 · D 635,5249 170×196
      - computed(M): position:absolute; top:412.969px
      - **See the route** _text_ `.framer-h9wqbf` — M 35,7204 321×154 · D 560,5195 321×115
        - text: “See the / route / See the / route” — font(M): Cormorant Upright 120px/76.8px w400 ls normal #4e3474 — font(D): Cormorant Upright 90px/57.6px w400 ls normal #4e3474
      - **Click to open the map** _text_ `.framer-45zct4` — M 110,7386 170×20 · D 635,5338 170×20
        - text: “Click to open the map” — font(M): Cormorant 17px/20.4px w400 ls normal #4e3474
      - **ChatGPT Image Aug 20, 2025 at 01_02_57 PM 1** _image_ `.framer-okxxtm` — M 157,7434 76×114 · D 682,5386 76×114
        - asset: `assets/images/iS3ts4kTWQdx3wHxV4eRWhlM6GY.png` (1024×1536, fit fill)
        - link: {'$ref': 'mbbsTWHqX'}

### Audio — code · `../../framer-source/src/SlideShow/framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js`
- editable props: Source: Enum;  : String;  : File; Playing: Boolean; Loop: Boolean; Progress: Number; volume: Number; Progress: Color = “{'$expr': 'Audio.defaultProps.progressColor'}”; Track: Color = “{'$expr': 'Audio.defaultProps.trackColor'}”; Player: Color = “{'$expr': 'Audio.defaultProps.background'}”; Font: None; gap: Number; Play/Pause: Boolean; Track: Boolean; Time: Boolean; On Leave: Boolean; On Play: Enum; onPlay: EventHandler; onPause: EventHandler; onEnd: EventHandler; onTimeUpdate: EventHandler
- Framer's stock Audio player (default-utils). Renders a <div> (background colour, padding, radius) containing `<audio class='framer-audio' preload='metadata' loop>` and a 16px play/pause SVG icon (no track/time in these templates: showTrack=false, showTime=false). Starts paused (`playing:false`; autoplay is blocked anyway); clicking the icon toggles `audio.play()`/`pause()`; `pauseOnExit:true` pauses it when the player scrolls out of view (the player sits in a sticky 'Music' frame so it stays in view); `onPlayGlobalPauseOption` 'continue'. Rebuild: a fixed round button toggling a looping <audio>.

### Moon — generated · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/nZCbxdyrHjZQi80i05I4/8YETxBqlAk2hSajekDcw/r2lOaxLNK.js`
- variants: Desktop (`VytUo85jY`), Phone (`FJ3_AMlrJ`)
- editable props: Instagram: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _image_ `.framer-n9jl7t` — M -182,12493 755×789 · D 470,9511 500×523
    - asset: `assets/images/unZZWhOkyxdkg8F1mKw33yJK5pQ.png` (508×531, fit fill)
    - **(unnamed)** _frame_ `.framer-1hk10wr` — M -47,12642 484×490 · D 586,9641 267×262
      - computed(M): position:absolute; top:149px
      - **Follow the action** _text_ `.framer-l8iqvm` — M 3,12738 383×118 · D 586,9645 267×95
        - text: “Follow / the action / Follow / the action” — font(M): Cormorant Upright 80px/59.2px w400 ls normal #4e3474 — font(D): Cormorant Upright 64px/47.36px w400 ls normal #4e3474
      - **Click to open Instagram** _text_ `.framer-4h7v7t` — M 84,12885 222×24 · D 590,9765 259×24
        - text: “Click to open Instagram” — font(M): Cormorant 20px/24px w400 ls normal #4e3474
      - **ChatGPT Image Aug 20, 2025 at 01_02_57 PM 1** _image_ `.framer-sx6vrq` — M 150,12938 89×98 · D 681,9814 78×86
        - asset: `assets/images/a419J1KdzVtZR9Jh5dZ3Lyu6RU.png` (236×260, fit stretch, pos center center)
        - link: {'$ref': 'HLKkJyfN9'}

### Event Card — generated · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/oRo0Ij6QtlKBw6TdvPt2/OnBovecqGzRcdfTIu7ns/aK3fHxEtT.js`
- variants: Event Card - Desktop (`f8ZQtF9Ld`), Event Card - Phone (`TLDeETRUV`), Tablet (`U9tGwE0mb`)
- editable props: Event: String = “Mehendi”; Date: String = “Thursday, January 25th ”; Image: ResponsiveImage; Venue: String = “JW Mariott, Mussoorie”; Time: String = “6pm Onwards”; Location: Link
- uses: sharedStyle
- **(unnamed)** _frame_ `` — M – · D –
  - **Event Card - Desktop ** _frame_ `.framer-1wxsim8` — M -93,2859 577×595 · D 235,3295 480×519
    - **All elements** _frame_ `.framer-1sj7bxg` — M -98,2940 586×484 · D 235,3313 480×484
      - **Event card** _frame_ `.framer-vjr4e` — M -98,2870 587×457 · D 235,3297 480×374
        - **(unnamed)** _frame_ `.framer-21z3c` — M -132,2963 655×262 · D 235,3360 480×262
          - computed(M): position:absolute; top:223.922px; transform:matrix(1, 0, 0, 1, -327.5, -131)
          - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateY(-50%) ${t}`'}
          - **Inside** _image_ `.framer-qtkr1u` — M 96,2958 197×296 · D 396,3370 158×237
            - computed(M): position:absolute; top:-5px; zIndex:1; borderTopLeftRadius:113.76px; transform:matrix(1, 0, 0, 1, -98.5781, 0)
            - fx: transformTemplate: {'$ref': 'transformTemplate2', '$expr': '(_,t)=>`translate(-50%, -50%) ${t}`'}
        - **Cane border** _image_ `.framer-7zi3aw` — M 6,2870 378×461 · D 321,3297 309×377
          - computed(M): filter:drop-shadow(rgba(0, 0, 0, 0.8) 0px 0px 9px)
          - asset: `assets/images/igxDnCEjBozB9NGYPnTUlljFk.png` (1024×1536, fit fill)
          - **Left gold leaves** _image_ `.framer-1t87b8r` — M -135,2751 415×414 · D 235,3176 382×381
            - computed(M): position:absolute; top:-119px
            - asset: `assets/images/lkjJYEzOGIA7bz1eXTWpMfHpsjc.png` (2914×2891, fit fit, pos center center)
        - **Right gold leaves** _image_ `.framer-16ehd6w` — M 36,2914 595×595 · D 333,3431 323×322
          - computed(M): position:absolute; top:124px; transform:matrix(-0.866025, -0.5, 0.5, -0.866025, 0, 0)
          - asset: `assets/images/lkjJYEzOGIA7bz1eXTWpMfHpsjc.png` (2914×2891, fit fit, pos center center)
      - **(unnamed)** _frame_ `.framer-1y72ygk` — M -98,3327 586×152 · D 235,3671 480×128
        - **Event name** _text_ `.framer-1b3yhm3` — M 100,3339 190×83 · D 397,3680 155×68
          - text: “Mehendi / Mehendi / Mehendi” — font(M): Cormorant Infant 55px/82.5px w400 ls normal #e6d3ff — font(D): Cormorant Infant 45px/67.5px w400 ls normal #e6d3ff
        - **Date and day** _text_ `.framer-t9x8jy` — M -98,3422 586×17 · D 235,3747 480×14
          - text: “Thursday, January 25th / JW Mariott, Mussoorie / 6pm Onwards / Thursday, January 25th / JW Mariott, Mussoorie / 6pm Onwards / Thursday, January 25th / JW Mariott, Mussoorie / 6pm Onwards” — font(M): Cormorant 17px/17px w400 ls normal #e6d3ff — font(D): Cormorant 14px/14px w400 ls normal #e6d3ff
        - **Venue** _text_ `.framer-xh99a9` — M -98,3439 586×14 · D 235,3761 480×14
          - text: “Thursday, January 25th / JW Mariott, Mussoorie / 6pm Onwards” — font(M): Cormorant 14px/14px w400 ls normal #e6d3ff
        - **Time** _text_ `.framer-1omarjm` — M -98,3453 586×14 · D 235,3775 480×14
          - text: “Thursday, January 25th / JW Mariott, Mussoorie / 6pm Onwards” — font(M): Cormorant 14px/14px w400 ls normal #e6d3ff
      - **Location** _frame_ `.framer-muryeq` — M -98,3479 586×14 · D 235,3798 480×14
        - **Map link** _text_ `.framer-1hgedki` — M -98,3479 586×14 · D 235,3798 480×14
          - text: “See the route” — font(M): Cormorant 14px/14px w700 ls normal #e6d3ff

### withoutFramerBadge — code · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/swMllNOtRjceGkpNSItP/RMHTqf5N6SLWubW1mK6e/Badge.js`
- `withoutFramerBadge` code override: injects CSS hiding the 'Made in Framer' badge. Not needed in a rebuild.

### Thing to know - Info — generated · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/u8iJyfuT0jkR4lMbUgGw/16I5IFJ0lvFs8bfTJpbQ/ZRbsVaPgC.js`
- variants: Desktop (`J1jpdeNFp`), Phone (`NhYDSHdkA`)
- editable props: Icon: ResponsiveImage; Title: String = “Hashtag”; Info: String = “While posting photos on social media please use the hashtag ”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-ws2yct` — M 79,11137 233×141 · D 239,9210 233×141
    - **(unnamed)** _frame_ `.framer-1nqscw9` — M 95,11137 200×141 · D 256,9210 200×141
      - **ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1** _image_ `.framer-1w0x74n` — M 136,11077 119×119 · D 320,9193 71×71
      - **Hashtag** _text_ `.framer-mmvjnq` — M 32,11205 327×71 · D 239,9272 234×38
        - text: “Hashtag / Hashtag” — font(M): Cormorant Upright 59px/70.8px w400 ls normal #e6d3ff — font(D): Cormorant Upright 32px/38.4px w400 ls normal #e6d3ff
      - **#BadriKiDulhania** _text_ `.framer-1qb8kic` — M 95,11285 200×54 · D 256,9318 200×50
        - text: “#BadriKiDulhania / While posting photos on social media please use the hashtag - #BadriKiDulhania” — font(M): Cormorant 15px/18px w400 ls normal #e6d3ff — font(D): Cormorant 14px/16.8px w400 ls normal #e6d3ff

### Couple's name — generated · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/uYrIRbiuzvz6Hz7uKVhP/7hMBhtNWfHrc1T28EAjp/fTpkHQ_TJ.js`
- variants: Desktop (`jRXYa6AaO`), Phone (`o6R_blFxt`)
- editable props: Name 1: String = “Abhishek”; and: String = “&”; Name 2: String = “Kanika”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-1o2x9ao` — M 0,13422 390×66 · D 0,10359 1440×105
    - **Bride** _text_ `.framer-g0yo23` — M 119,13422 152×18 · D 593,10359 254×30
      - text: “Abhishek / Abhishek” — font(M): Cormorant Upright 60px/18.06px w400 ls normal #adbaff — font(D): Cormorant Upright 100px/30.1px w400 ls normal #adbaff
    - **&** _text_ `.framer-1snbgqb` — M 157,13440 75×30 · D 664,10389 113×45
      - text: “& / &” — font(M): Cormorant Upright 100px/30.1px w400 ls normal #00eaff — font(D): Cormorant Upright 150px/45.15px w400 ls normal #00eaff
    - **Groom** _text_ `.framer-19aos8w` — M 119,13470 152×18 · D 593,10434 254×30
      - text: “Kanika / Kanika” — font(M): Cormorant Upright 60px/18.06px w400 ls normal #3fa9ff — font(D): Cormorant Upright 100px/30.1px w400 ls normal #3fa9ff

### Family names — generated · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/vTzWoHw3UsvFm7tpx1xS/W6XD4tmTKbecgcFkaxjb/DtOkRSoak.js`
- variants: Desktop + tablet (`cxOPglJUc`), Phone (`CFIJFYSBK`)
- editable props: Blessing of: String = “With the heavenly blessings of ”; Grandparents: String = “Smt. Sita Devi & Sm. Kamal Mittal”; Parents: String = “Mrs. Lata & Mr. Kishore Kapoor”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + tablet** _frame_ `.framer-1ajz85j` — M 0,1974 390×206 · D 0,1945 1440×256
    - computed(M): overflow:clip
    - **With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri** _text_ `.framer-zs92zq` — M 89,2012 212×20 · D 561,1983 318×30
      - text: “With the heavenly blessings of  / With the heavenly blessings of ” — font(M): Cormorant Upright 20px/20px w400 ls -0.6px #e6d2ff — font(D): Cormorant Upright 30px/30px w400 ls -0.9px #e6d2ff
    - **With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri** _text_ `.framer-rnwhrz` — M 37,2042 315×20 · D 483,2023 473×30
      - text: “Smt. Sita Devi & Sm. Kamal Mittal / Smt. Sita Devi & Sm. Kamal Mittal” — font(M): Cormorant Upright 20px/20px w400 ls -0.6px #e6d2ff — font(D): Cormorant Upright 30px/30px w400 ls -0.9px #e6d2ff
    - **and** _text_ `.framer-c3z91e` — M 179,2072 32×30 · D 696,2063 48×45
      - text: “—— / ——” — font(M): Cormorant Upright 20px/30px w400 ls -0.6px #e6d2ff — font(D): Cormorant Upright 30px/45px w400 ls -0.9px #e6d2ff
    - **Mrs. Lata & Mr. Kishore Kapoor** _text_ `.framer-10c3gyq` — M 85,2112 220×30 · D 555,2118 330×45
      - text: “Mrs. Lata & Mr. Kishore Kapoor / Mrs. Lata & Mr. Kishore Kapoor” — font(M): Cormorant Upright 20px/30px w400 ls -0.6px #e6d2ff — font(D): Cormorant Upright 30px/45px w400 ls -0.9px #e6d2ff

### Countdown — code · `../../framer-source/src/SlideShow/framerusercontent.com/modules/YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js`
- editable props: Date: Date = “{'$expr': 'defaultDate.toISOString()'}”; UTC: Number = “0”; Style: Object; font: Font; color: Color = “#999”; Label: Color = “rgba(153,153,153,0.5)”; onComplete: EventHandler
- Benjamin den Boer's Countdown. `difference = new Date(date).setUTCHours(pickTime) - now`; re-renders every second (setTimeout aligned to the next whole second); renders `<p>` with days/hours/minutes(/seconds) and either ':' separators (labelType=true) or custom labels D/H/M/S (labelType=false) coloured with labelColor; tabular-nums; when the date has passed it renders the literal string `00:00:00:00`. Hidden (visibility) until first client render.

### Smooth Scroll — code · `../../framer-source/src/SmoothScroll_Prod/framerusercontent.com/modules/Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js`
- editable props: Intensity: Number = “10”
- Framer-University 'Smooth Scroll' code component. Instantiates Lenis 1.1.9 (`new Lenis({duration: intensity/10})`, so intensity 10 -> duration 1.0s), drives it with a requestAnimationFrame loop, scrolls to top on mount, stops Lenis when any element has `data-frameruni-stop-scroll` or <html> has overflow:hidden (MutationObserver), adds `data-lenis-prevent` to every element with overflow:auto, and hijacks same-page #anchor links to `lenis.scrollTo(hash, {offset: -scrollMarginTop})`. Injects CSS: `html.lenis{height:auto}`, `.lenis.lenis-smooth{scroll-behavior:auto!important}`, `.lenis.lenis-stopped{overflow:hidden}`. Rebuild: `new Lenis({ duration: 1 })` + rAF loop (or lenis/react).

### Mantra 2 — generated · `../../framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/zVagNTti05gobMvcZAk3/4DXjGXeRB6gnSd9lev6J/qW0bAXyVu.js`
- editable props: Mantra: String = “ॐ श्री गणेशाय नम”
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-17ujsoy` — M 133,1753 124×68 · D 658,1691 124×68
    - computed(M): overflow:clip
    - **ॐ श्री गणेशाय नम** _text_ `.framer-icwubz` — M 133,1753 124×68 · D 658,1691 124×68
      - text: “ॐ श्री गणेशाय नम” — font(M): Gotu 15px/22.5px w400 ls normal #e6d3ff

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
  - **Variant 1** _text-fragment_ `.framer-149jzij` — M 72,636 246×48 · D 1154,27 246×48
    - computed(M): backgroundColor:rgba(255, 255, 255, 0.73); borderTopLeftRadius:38.81px
    - text: “Buy Now  / INR 3999 / INR 1999” — font(M): Manrope 22px/26.4px w600 ls -0.44px #000000
    - link: {'$ref': 'oYsZVBOnc', '$expr': 'undefined'}
    - **₹ 5999** _text_ `.framer-z9wsth` — M 106,647 91×26 · D 1188,38 91×26
      - text: “Buy Now ” — font(M): Manrope 22px/26.4px w600 ls -0.44px #000000
    - **₹ 5999** _text_ `.framer-1uyt5ek` — M 229,649 74×22 · D 1311,40 74×22
      - text: “INR 3999 / INR 1999” — font(M): Manrope 18px/21.6px w600 ls -0.36px #ffffff
