# city-2 — Framer layer tree

Demo: https://www.missingpieceinvites.com/demos/city-2 · page source: `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/3rO98hA3zNhU2UJEsoQr/Xcxex6Q1XdYprUuPORAw/p2XfxrXvx.js`

Breakpoints: **Phone** `(max-width: 809.98px)` (`.framer-v-5yvtkz`), **Tablet** `(min-width: 810px) and (max-width: 1199.98px)` (`.framer-v-17nwvis`), **Desktop** `(min-width: 1200px)` (`.framer-v-140rle5`)

Page height: mobile 12983px · desktop 11288px

Legend: `M`/`D` = measured box on mobile (390w) / desktop (1440w) as `x,y w×h` in document px; `css` = authored Framer CSS (Desktop base → `Phone:` overrides); trivial unnamed wrappers are collapsed. Full data incl. computed styles: `layer-tree.json`.

## Page
- **(unnamed)** _frame_ `.framer-140rle5` — M 0,0 390×12983 · D 0,0 1440×11288
  - css: background-color:#ffffff; display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:1200px; · Phone: background-color:#7b8eaa; width:390px
  - computed(M): overflow:clip; backgroundColor:rgb(123, 142, 170)
  - **Smooth Scroll** _code-component: Smooth Scroll_ `.framer-aelggc-container` — M hidden · D hidden
    - css: height:auto; position:relative; width:auto
    - props: Intensity=17
    - props by breakpoint: {"Phone": {"intensity": 20}}
  - **Main Container** _frame_ `.framer-7hi09h` — M 0,0 390×12983 · D 0,0 1440×11288
    - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%
    - computed(M): overflow:clip
    - **Buy button stack** _frame_ `.framer-146lrw8` — M 0,620 390×1 · D 0,0 1440×1
      - css: bottom:10px; display:flex; flex-direction:row; gap:10px; height:1px; padding:0px; position:sticky; top:0px; width:100%; z-index:10; · Phone: top:620px
      - computed(M): position:sticky; top:620px; zIndex:10
      - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
      - **Floating button** _component: Floating button_ `.framer-74gny0-container` — M 72,636 246×48 · D 1154,27 246×48
        - css: height:48px; position:absolute; right:40px; top:27px; width:auto; z-index:10; · Phone: left:50%; right:unset; top:16px
        - computed(M): position:absolute; top:16px; zIndex:10; transform:matrix(1, 0, 0, 1, -123, 0)
        - fx: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
        - fx on Phone: in-view: enter {opacity:0} -> visible [type=spring duration=2 bounce=0.2 delay=2]; exit {opacity:0}; once=False threshold=0 | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
        - props: Link=https://rzp.io/rzp/city2; Variant=Variant 1
        - props by breakpoint: {"Phone": {"transformTemplate": {"$ref": "transformTemplate1", "$expr": "(_,t)=>`translateX(-50%) ${t}`"}}}
    - **Watermark** _frame_ `.framer-gmkspj` — M 0,10 390×1 · D 0,130 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:130px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
      - **Watermark** _component: Watermark_ `.framer-1yrtxnj-container` — M 24,502 343×77 · D 991,449 327×73
        - css: height:73px; left:calc(80.16666666666669% - 327px / 2); position:absolute; top:calc(35500% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(53000% - 77px / 2); width:343px
        - computed(M): position:absolute; top:491.5px; zIndex:3; opacity:0.37
      - **Trans** _image_ `.framer-1er8nyl` — M 0,10 392×850 · D – · hidden on Desktop,Tablet
        - css: aspect-ratio:0.4612676056338028 / 1; height:var(--framer-aspect-ratio-supported, 850px); left:0px; position:absolute; right:-2px; top:0px; z-index:9
        - computed(M): position:absolute; top:0px; zIndex:9
        - asset: `assets/images/CrkrJDdeoM65OHFWoOmjt0Jln9Y.png` (393×852, fit fill)
    - **Watermark** _frame_ `.framer-muzf3u` — M 0,10 390×1 · D – · hidden on Desktop,Tablet
      - css: bottom:0px; display:flex; flex-direction:row; gap:10px; height:1px; padding:0px; position:sticky; top:10px; width:100%; z-index:10
      - computed(M): position:sticky; top:10px; zIndex:10
      - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
      - **Watermark** _component: Watermark_ `.framer-1vqlzvv-container` — M 24,682 343×77 · D –
        - css: height:77px; left:calc(50.00000000000002% - 343px / 2); position:absolute; top:calc(71000% - 77px / 2); width:343px; z-index:3
        - computed(M): position:absolute; top:671.5px; zIndex:3; opacity:0.37
    - **Watermark** _frame_ `.framer-1elatqn` — M 0,10 390×1 · D 0,130 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:130px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
      - **Watermark** _component: Watermark_ `.framer-11cgcd4-container` — M 24,335 343×77 · D 167,448 327×73
        - css: height:73px; left:calc(22.91666666666669% - 327px / 2); position:absolute; top:calc(35400% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(36300% - 77px / 2); width:343px
        - computed(M): position:absolute; top:324.5px; zIndex:3; opacity:0.37
    - **Watermark** _frame_ `.framer-mngtlr` — M 0,10 390×1 · D 0,100 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:100px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
      - **Watermark** _component: Watermark_ `.framer-14nulin-container` — M 24,193 343×77 · D 557,208 327×73
        - css: height:73px; left:calc(50.00000000000002% - 327px / 2); position:absolute; top:calc(14400% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(22100% - 77px / 2); width:343px
        - computed(M): position:absolute; top:182.5px; zIndex:3; opacity:0.37
    - **Watermark** _frame_ `.framer-v1cs2k` — M 0,10 390×1 · D 0,150 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:150px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
      - **Watermark** _component: Watermark_ `.framer-nbgyap-container` — M 24,49 343×77 · D 557,670 327×73
        - css: height:73px; left:calc(50.00000000000002% - 327px / 2); position:absolute; top:calc(55600% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(7700% - 77px / 2); width:343px
        - computed(M): position:absolute; top:38.5px; zIndex:3; opacity:0.37
    - **Music** _frame_ `.framer-1nkq9it` — M 195,620 1×1 · D 720,10 1×1
      - css: display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:10px; width:min-content; z-index:10; · Phone: top:620px
      - computed(M): position:sticky; top:620px; zIndex:10
      - **Add your music file** _code-component: Audio_ `.framer-2fmrhl-container` — M 321,634 39×39 · D 1239,99 1×32
        - css: height:29px; position:absolute; right:-520px; top:90px; width:1px; z-index:10; · Phone: height:39px; right:-165px; top:14px; width:39px
        - computed(M): position:absolute; top:14px; zIndex:10; transform:matrix(1.00723, 0, 0, 1.00723, 0, 0)
        - fx: loop: to {scale:1.1} [type=spring duration=1 bounce=0.15 delay=0] repeatType=mirror repeatDelay=0 pauseOffscreen=False
        - props: Player=rgb(248, 104, 0); borderRadius=8; bottomLeftRadius=8; bottomRightRadius=8; Font={}; gap=15; isMixedBorderRadius=False; Loop=True; padding=14; paddingBottom=14; paddingLeft=14; paddingPerSide=False; paddingRight=14; paddingTop=14; On Leave=True; Playing=True; Progress=0; Progress=rgb(255, 255, 255); Play/Pause=True; Time=False; Track=False; srcFile=https://framerusercontent.com/assets/q8x7MYVF61gOLfkcxdG7dlXjxw.mp3; Source=Upload; srcUrl=https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3; topLeftRadius=8; topRightRadius=8; Track=rgb(255, 255, 255); volume=100
        - props by breakpoint: {"Phone": {"background": "rgba(247, 103, 0, 0.83)", "borderRadius": 20, "bottomLeftRadius": 20, "bottomRightRadius": 20, "onPlayGlobalPauseOption": "pause", "padding": 10, "paddingBottom": 10, "paddingLeft": 10, "paddingRight": 10, "paddingTop": 10, "srcUrl": "", "topLeftRadius": 20, "topRightRadius
    - **Section 1** _frame_ `.framer-z0we0n` — M 0,7 390×844 · D 0,6 1440×900
      - css: display:flex; flex-direction:column; gap:10px; height:100vh; padding:0px; position:relative; width:100%; · Phone: padding:0px 0px 150px 0px
      - **Content** _frame_ `.framer-15hn5ff` — M 0,7 390×273 · D 0,6 1440×444
        - css: display:flex; flex-direction:column; gap:36px; height:min-content; padding:0px; position:relative; width:100%; · Phone: gap:0px
        - **CAR** _frame_ `.framer-i826jr` — M -120,437 631×423 · D 205,316 1030×702
          - css: aspect-ratio:1.4675694939415538 / 1; height:var(--framer-aspect-ratio-supported, 702px); left:50%; position:absolute; top:310px; width:1030px; z-index:10; · Phone: height:423px; left:calc(50.00000000000002% - 631px / 2); top:430px; width:631px; z-index:9
          - computed(M): position:absolute; top:430px; zIndex:9
          - fx: appear(on load, optimized): {scale:2, x:-920, y:340} -> {identity} [type=spring delay=0 stiffness=70 damping=53 mass=1.6]
          - fx: scroll-transform (trigger=onScrollTarget, viewportThreshold=0.5): @start {identity} -> @ref {scale:0.2, x:911, y:-16}
          - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
          - fx on Phone: appear(on load, optimized): {scale:1.9, x:-660, y:250} -> {identity} [type=spring delay=0 stiffness=70 damping=73 mass=1.6] | scroll-transform (trigger=onScrollTarget, viewportThreshold=0.5): @start {identity} -> @ref {scale:0.2, x:290, y:-20} | transformTemplate: None
        - **SKY** _image_ `.framer-1cnw33p` — M 0,7 390×844 · D 0,6 1440×900
          - css: height:100vh; left:0px; position:absolute; right:0px; top:0px; z-index:0
          - computed(M): position:absolute; top:0px; zIndex:0
          - asset: `assets/images/fLGamlH2btcCdaNTj1Bd4kvcjXQ.png` (1350×1056, fit fill)
          - fx on Phone: parallax: speed=70% offset=0 adjustPosition=False
        - **Names + Lanterns 2** _frame_ `.framer-n80g17` — M 0,7 390×273 · D 0,6 1440×444
          - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:122px 0px 122px 0px; position:relative; width:100%; · Phone: padding:63px 0px 63px 0px; z-index:1
          - computed(M): zIndex:1; mixBlendMode:hard-light
          - **Couple's names 3** _component: Couple's names 3_ `.framer-1if6ejn-container` — M 0,70 390×147 · D 0,128 1440×200
            - css: height:auto; position:relative; width:1px
            - props: Name 2=KANIKA; Name 1=ABHISHEK; Variant=Desktop
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
    - **Section 1** _image_ `.framer-1ij93pv` — M 0,851 390×5484 · D 0,906 1440×4475
      - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px; position:relative; width:100%; · Phone: padding:0px 0px 150px 0px
      - **Content** _image_ `.framer-5jqji0` — M 0,851 390×5334 · D 0,906 1440×4475
        - css: display:flex; flex-direction:column; gap:36px; height:min-content; padding:0px; position:relative; width:100%; · Phone: gap:0px
        - asset: `assets/images/Wp2k3wbpGde7a6Jnyh7KtVOAgR0.png` (1386×5741, fit fill)
        - **Invite** _frame_ `.framer-1lxfu1h` — M 0,851 390×1174 · D 0,906 1440×1843
          - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:315px 0px 100px 0px; position:relative; width:100%; · Phone: padding:121px 0px 0px 0px; z-index:2
          - computed(M): zIndex:2; overflow:clip
          - **Mantra 2** _component: Mantra 2_ `.framer-124y56d-container` — M 133,972 124×23 · D 658,1221 124×23
            - css: height:auto; position:relative; width:124px
            - props: Mantra=ॐ श्री गणेशाय नम
          - **Ganesha ji** _image_ `.framer-7131ur` — M 128,1005 134×134 · D 637,1254 166×166
            - css: aspect-ratio:1 / 1; height:var(--framer-aspect-ratio-supported, 166px); position:relative; width:166px; · Phone: height:var(--framer-aspect-ratio-supported, 134px); width:134px
            - asset: `assets/images/tjsmDC8g305SmMs98B3ABqR5QE.png` (279×296, fit fill)
          - **Groom's family names** _component: Groom's family names_ `.framer-15s2v3f-container` — M 0,1149 390×206 · D 0,1430 1440×256
            - css: height:auto; position:relative; width:100%
            - props: Grandparents=Smt. Lata Devi & Sm. Kamal Kapoor; Blessing of=With the heavenly blessings of ; Parents=Mrs. Reena & Mr. Rajiv Kapoor; Variant=Desktop
            - props by breakpoint: {"Phone": {"variant": "Phone"}, "Tablet": {"variant": "Tablet"}}
          - **Middle text** _frame_ `.framer-1v9t2yt` — M 0,1365 390×163 · D 0,1696 1440×116
            - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%; · Phone: height:163px
            - computed(M): overflow:clip
            - **INVITE** _text_ `.framer-vhbesf` — M 66,1388 258×116 · D 559,1696 323×116
              - css: height:116px; position:relative; width:auto
              - text: “INVITE” — font(M): Cormorant Infant 80px/96px w400 ls normal #f3ecba — font(D): Cormorant Infant 100px/70px w400 ls normal #f3ecba
          - **Join us** _component: Join us_ `.framer-13crls3-container` — M -28,1538 446×31 · D 497,1822 446×31
            - css: height:31px; position:relative; width:446px
            - props: Join us=You to join us in the wedding celebrations of; Variant=Desktop
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
          - **Bride & Groom** _component: Bride & Groom_ `.framer-igjlsv-container` — M 0,1579 390×257 · D 0,1863 1440×568
            - css: height:auto; position:relative; width:100%
            - props: Name 2=Kanika; Name 1=Abhishek; Variant=Desktop
            - props by breakpoint: {"Phone": {"variant": "Phone"}, "Tablet": {"variant": "Tablet"}}
          - **Bride's family names** _component: Bride's family names_ `.framer-f1h5ws-container` — M 0,1846 390×179 · D 0,2440 1440×209
            - css: height:auto; position:relative; width:100%
            - props: Parents=Mrs. Shalini & Mr. Aakash Mittal,; Relation=Daughter of; Variant=Desktop
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
        - **Events** _frame_ `.framer-vr8qqo` — M 0,2025 390×3032 · D 0,2785 1440×1400
          - css: display:flex; flex-direction:row; gap:100px 10px; height:min-content; padding:0px; position:relative; width:100%; · Phone: gap:40px 0px
          - **Card 1** _component: Event Card_ `.framer-1xxttys-container` — M -93,2025 577×472 · D 235,2785 480×400
            - css: height:400px; position:relative; width:480px; · Phone: height:auto; width:577px; z-index:2
            - computed(M): zIndex:2
            - props: Event=Mehendi; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Rambagh, Jaipur; Variant=Event Card - Desktop
            - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
          - **Card 2** _component: Event Card_ `.framer-1mhegaa-container` — M -93,2537 577×472 · D 725,2785 480×400
            - css: height:400px; position:relative; width:480px; · Phone: height:auto; width:577px; z-index:2
            - computed(M): zIndex:2
            - props: Event=Haldi; Time=6pm Onwards; Date=Friday, March 10th 2026; Venue=Rambagh, Jaipur; Variant=Event Card - Desktop
            - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
          - **Card 3** _component: Event Card_ `.framer-y390rh-container` — M -93,3049 577×472 · D 235,3285 480×400
            - css: height:400px; position:relative; width:480px; · Phone: height:auto; width:577px; z-index:2
            - computed(M): zIndex:2
            - props: Event=Cocktail; Time=6pm Onwards; Date=Friday, March 10th 2026; Venue=Rambagh, Jaipur; Variant=Event Card - Desktop
            - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
          - **Card 4** _component: Event Card_ `.framer-8j9rab-container` — M -93,3561 577×472 · D 725,3285 480×400
            - css: height:400px; position:relative; width:480px; · Phone: height:auto; width:577px; z-index:2
            - computed(M): zIndex:2
            - props: Event=Engagement; Time=6pm Onwards; Date=Friday, March 11th 2026; Venue=Rambagh, Jaipur; Variant=Event Card - Desktop
            - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
          - **Card 5** _component: Event Card_ `.framer-15hmep-container` — M -93,4073 577×472 · D 235,3785 480×400
            - css: height:400px; position:relative; width:480px; · Phone: height:auto; width:577px; z-index:2
            - computed(M): zIndex:2
            - props: Event=Shaadi; Time=6pm Onwards; Date=Friday, March 12th 2026; Venue=Rambagh, Jaipur; Variant=Event Card - Desktop
            - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
          - **Card 6** _component: Event Card_ `.framer-v371mv-container` — M -93,4585 577×472 · D 725,3785 480×400
            - css: height:400px; position:relative; width:480px; · Phone: height:auto; width:577px; z-index:2
            - computed(M): zIndex:2
            - props: Event=Reception; Time=6pm Onwards; Date=Friday, March 17th 2026; Venue=Rambagh, Jaipur; Variant=Event Card - Desktop
            - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
        - **CTA - Location** _frame_ `.framer-1shshbr` — M 0,5057 390×828 · D 0,4221 1440×577
          - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:99px 0px 100px 0px; position:sticky; top:10px; width:100%; z-index:2; · Phone: padding:0px 0px 300px 0px; z-index:3
          - computed(M): position:sticky; top:10px; zIndex:3
          - fx: scroll-transform (trigger=onScrollTarget, viewportThreshold=1): @start {identity} -> @ref {y:80}
          - fx on Phone: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:700}
          - **(unnamed)** _frame_ `.framer-1xd5ngg` — M 0,5057 390×528 · D 0,4320 1440×378
            - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px; position:relative; width:100%; z-index:1; · Phone: height:528px; position:sticky; top:50px; z-index:2
            - computed(M): position:sticky; top:50px; zIndex:2
            - **CTA - Maps** _component: CTA - 1_ `.framer-844aq3-container` — M 0,5056 390×420 · D 0,4320 1440×269
              - css: height:auto; position:relative; width:100%; · Phone: z-index:2
              - computed(M): zIndex:2
              - props: Variant=Desktop
              - props by breakpoint: {"Phone": {"variant": "Phone"}}
            - **Button** _component: Button_ `.framer-gug0pj-container` — M 0,5486 390×99 · D 0,4599 1440×99
              - css: height:auto; position:relative; width:100%; · Phone: z-index:2
              - computed(M): zIndex:2
              - props: Link=https://missingpiecevites.com; Variant=Section 1
        - **Spacer** _frame_ `.framer-8anfl6` — M 0,5885 390×300 · D 0,4834 1440×547
          - css: display:flex; flex-direction:column; gap:10px; height:547px; padding:0px; position:relative; width:100%; z-index:2; · Phone: height:239px; padding:0px 0px 300px 0px; z-index:3
          - computed(M): zIndex:3
          - fx on Phone: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:700}
    - **Section 2** _image_ `.framer-44s8bm` — M 0,6335 390×2755 · D 0,5381 1440×3252
      - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px 0px 700px 0px; position:relative; width:100%; z-index:2; · Phone: z-index:3
      - computed(M): zIndex:3
      - asset: `assets/images/CxMq9eNVYFWeipRkOH7L6BF7EV4.png` (1350×3716, fit fill)
      - **Breaker** _frame_ `.framer-115zf7b` — M 0,6335 390×12 · D 0,5381 1440×26
        - css: display:flex; flex-direction:column; gap:10px; height:26px; padding:0px; position:relative; width:100%; z-index:4; · Phone: height:12px; z-index:2
        - computed(M): zIndex:2
        - **Vintage car** _image_ `.framer-1he4owm` — M -79,6047 548×365 · D 226,4889 988×658
          - css: aspect-ratio:1.5011600928074247 / 1; height:var(--framer-aspect-ratio-supported, 659px); left:50%; position:absolute; top:-492px; width:988px; z-index:2; · Phone: height:var(--framer-aspect-ratio-supported, 365px); top:-288px; width:548px
          - computed(M): position:absolute; top:-288px; zIndex:2; transform:matrix(1, 0, 0, 1, -274, 0)
          - asset: `assets/images/T1dORVl8kMLXNd7ShMJWzCpoHtM.png` (629×431, fit fill)
          - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
          - fx on Tablet: transformTemplate: None
      - **Meet the bride and groom** _frame_ `.framer-16muty9` — M 0,6357 390×1557 · D 0,5417 1440×2095
        - css: display:flex; flex-direction:column; gap:97px; height:min-content; padding:300px 0px 200px 0px; position:relative; width:100%; z-index:2; · Phone: padding:125px 30px 200px 30px
        - computed(M): zIndex:2
        - **Content** _frame_ `.framer-10n367t` — M 30,6482 330×552 · D 0,5717 1440×463
          - css: display:flex; flex-direction:column; gap:57px; height:min-content; padding:0px 300px 0px 300px; position:relative; width:100%; · Phone: gap:45px; padding:0px 30px 0px 30px
          - computed(M): overflow:clip
          - **Heading** _frame_ `.framer-4xcko8` — M 60,6482 270×143 · D 300,5717 840×214
            - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px; position:relative; width:100%
            - computed(M): overflow:clip
            - **meet the** _text_ `.framer-4wulps` — M 60,6482 270×25 · D 481,5717 479×36
              - css: height:auto; position:relative; width:479px; · Phone: width:100%
              - text: “meet the” — font(M): Aboreto 21px/25.2px w400 ls normal #fbede2 — font(D): Aboreto 30px/36px w400 ls normal #fbede2
            - **bride and groom** _text_ `.framer-ewzo4f` — M 60,6517 270×108 · D 481,5763 479×168
              - css: height:auto; position:relative; width:479px; · Phone: width:100%
              - text: “ bride and groom” — font(M): Aboreto 45px/54px w400 ls normal #fbede2 — font(D): Aboreto 70px/84px w400 ls normal #fbede2
          - **Couple's message** _component: Couple's message_ `.framer-4vvxv5-container` — M 60,6670 270×364 · D 300,5988 840×192
            - css: height:192px; position:relative; width:100%; · Phone: height:auto
            - props: Message=We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and has touched us both deeply. We would like to take this opportunity to thank everyone most sincerely for their kindness.We are looking forward to see you at the wedding.; Variant=Variant 1
        - **Mirror** _component: Mirror_ `.framer-yjuepj-container` — M 30,7131 330×583 · D 0,6277 1440×1035
          - css: height:auto; position:relative; width:100%
          - props: Variant=Desktop
          - props by breakpoint: {"Phone": {"variant": "Phone"}}
      - **CTA - RSVP** _frame_ `.framer-pgmz0q` — M 0,7924 390×466 · D 0,7522 1440×411
        - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px; position:sticky; top:10px; width:100%; z-index:1; · Phone: padding:0px 0px 55px 0px; top:50px
        - computed(M): position:sticky; top:50px; zIndex:1
        - fx: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:600}
        - fx on Phone: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:850}
        - **Stack** _frame_ `.framer-10nmk4w` — M 0,7924 390×411 · D 0,7522 1440×411
          - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px; position:sticky; top:10px; width:100%; z-index:1
          - computed(M): position:sticky; top:10px; zIndex:1
          - **CTA - RSVP** _component: CTA - Instagram_ `.framer-1jlsmer-container` — M 0,7924 390×302 · D 0,7522 1440×302
            - css: height:auto; position:relative; width:100%; z-index:1
            - computed(M): zIndex:1
          - **Button** _component: Button_ `.framer-2esbds-container` — M 0,8236 390×99 · D 0,7834 1440×99
            - css: height:auto; position:relative; width:100%; z-index:1
            - computed(M): zIndex:1
            - props: Link=https://wa.me/91XXXXXXXXXX; Variant=Section 2
    - **Section 3** _image_ `.framer-1vpz21r` — M 0,9090 390×2965 · D 0,8633 1440×1755
      - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px 0px 302px 0px; position:relative; width:100%; z-index:3
      - computed(M): zIndex:3
      - asset: `assets/images/munXckNtNDlAiOMLLgrVsV1o.png` (1350×2048, fit fill)
      - **Breaker** _frame_ `.framer-1m0xh4q` — M 0,9090 390×76 · D 0,8633 1440×200
        - css: display:flex; flex-direction:column; gap:10px; height:100px; padding:160px 0px 40px 0px; position:relative; width:100%; z-index:4; · Phone: height:76px; padding:0px; z-index:3
        - computed(M): zIndex:3
        - **Vintage car** _image_ `.framer-5o3qza` — M -335,8641 1060×706 · D -175,7854 1790×1192
          - css: aspect-ratio:1.5011600928074247 / 1; height:var(--framer-aspect-ratio-supported, 1193px); left:50%; position:absolute; top:-779px; width:1790px; z-index:2; · Phone: height:var(--framer-aspect-ratio-supported, 706px); top:-449px; width:1060px; z-index:5
          - computed(M): position:absolute; top:-449px; zIndex:5; transform:matrix(1, 0, 0, 1, -530, 0)
          - asset: `assets/images/O07fRruEj5em3moPWz2blxIGqRI.png` (520×779, fit fit, pos center center)
          - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
      - **Things to know section** _frame_ `.framer-jcebrp` — M 0,9176 390×2027 · D 0,8843 1440×822
        - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px; position:relative; width:100%; z-index:2; · Phone: padding:0px 0px 100px 0px
        - computed(M): zIndex:2
        - **Combined** _frame_ `.framer-1ytz0ta` — M 0,9176 390×1927 · D 0,8843 1440×822
          - css: display:flex; flex-direction:column; gap:97px; height:min-content; padding:64px 0px 0px 0px; position:relative; width:100%; z-index:2; · Phone: height:1927px; padding:160px 30px 0px 30px
          - computed(M): zIndex:2
          - **Heading** _frame_ `.framer-1kbou0t` — M 30,9336 330×249 · D 0,8907 1440×273
            - css: display:flex; flex-direction:column; gap:57px; height:min-content; padding:0px 300px 0px 300px; position:relative; width:100%; · Phone: padding:0px 30px 0px 30px
            - **Things to know** _text_ `.framer-1ohxdmg` — M 60,9336 270×120 · D 481,8907 479×168
              - css: height:auto; position:relative; width:479px; · Phone: width:100%
              - text: “Things to know” — font(M): Aboreto 50px/60px w400 ls normal #696b36 — font(D): Aboreto 70px/84px w400 ls normal #696b36
            - **We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and has touched us both deeply. We would like to take this opportunity to thank everyone most sincerely for their kindness. We are looking forward to see you at the wedding.** _text_ `.framer-1xbsr8c` — M 60,9513 270×72 · D 300,9132 840×48
              - css: height:auto; position:relative; width:100%
              - text: “To help you feel at ease and enjoy every moment of the celebrations, we’ve gathered a few thoughtful details we’d love for you to know before the big day.” — font(M): Yaldevi 15px/18px w400 ls normal #696b36 — font(D): Yaldevi 20px/24px w400 ls normal #696b36
          - **Information** _frame_ `.framer-ipolp4` — M 30,9682 330×1503 · D 0,9277 1440×388
            - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px 0px 200px 0px; position:relative; width:100%; · Phone: flex-direction:column; gap:204px; padding:80px 0px 200px 0px; z-index:2
            - computed(M): zIndex:2
            - **Hashtag** _component: Thing to know - Info_ `.framer-1iwe0ko-container` — M 79,9762 233×141 · D 239,9301 233×141
              - css: height:141px; position:relative; width:233px
              - props: Info=While posting photos on social media please use the hashtag - #abkan; Title=Hashtag; Icon=assets/images/5y8vl5sZQRnq3EHTA5uUoYOFwI.png; Variant=Desktop
              - props by breakpoint: {"Phone": {"variant": "Phone"}}
            - **Weather** _component: Thing to know - Info_ `.framer-1ui7cgh-container` — M 79,10107 233×141 · D 482,9301 233×141
              - css: height:141px; position:relative; width:233px
              - props: Info=It will be mostly sunny with temperature reaching up to 28 degrees at the venue; Title=Weather; Icon=assets/images/ySjcx5lvJ1tclhTZAudrTerk.png; Variant=Desktop
              - props by breakpoint: {"Phone": {"variant": "Phone"}}
            - **Staff** _component: Thing to know - Info_ `.framer-19q0khu-container` — M 79,10452 233×141 · D 725,9301 233×141
              - css: height:141px; position:relative; width:233px
              - props: Info=We recommend the nearby hotel called Bhola Bhawan near the venue for the staff members; Title=Staff; Icon=assets/images/fYRKGxDRZ6jYoWaWFqoL0kvBV2M.png; Variant=Desktop
              - props by breakpoint: {"Phone": {"variant": "Phone"}}
            - **Parking** _component: Thing to know - Info_ `.framer-au7054-container` — M 79,10797 233×188 · D 968,9277 233×188
              - css: height:188px; position:relative; width:233px
              - props: Info=Valet parking for all our guests will be available at the venue; Title=Parking; Icon=assets/images/a6hem7eXgySxttf4hkfazX1KQg.png; Variant=Desktop
              - props by breakpoint: {"Phone": {"variant": "Phone"}}
      - **CTA - Instagram** _frame_ `.framer-1cwb6w6` — M 0,11213 390×540 · D 0,9675 1440×411
        - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:sticky; top:10px; width:100%; z-index:1; · Phone: padding:0px 0px 50px 0px; top:50px
        - computed(M): position:sticky; top:50px; zIndex:1
        - fx: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:700}
        - fx on Phone: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:1100}
        - **Stack** _frame_ `.framer-148fx71` — M 0,11213 390×490 · D 0,9675 1440×411
          - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px; position:relative; width:1px; z-index:1; · Phone: position:sticky; top:10px
          - computed(M): position:sticky; top:10px; zIndex:1
          - **CTA - Instagram** _component: CTA - 3_ `.framer-12ebn1e-container` — M 0,11213 390×381 · D 0,9675 1440×302
            - css: height:auto; position:relative; width:100%; z-index:1; · Phone: height:381px
            - computed(M): zIndex:1
            - props: Variant=Desktop
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
          - **Button** _component: Button_ `.framer-1s5m4iz-container` — M 0,11604 390×99 · D 0,9987 1440×99
            - css: height:auto; position:relative; width:100%; z-index:1; · Phone: position:sticky; top:10px
            - computed(M): position:sticky; top:10px; zIndex:1
            - props: Link=https://missingpieceinvites.com; Variant=Section 3
    - **Footer** _frame_ `.framer-1xe1t5k` — M 0,12055 390×928 · D 0,10388 1440×900
      - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px; position:relative; width:100%; z-index:3; · Phone: z-index:4
      - computed(M): zIndex:4
      - **Footer** _frame_ `.framer-bju1kx` — M 0,12055 390×928 · D 0,10388 1440×900
        - css: display:flex; flex-direction:column; gap:10px; height:100vh; padding:0px; position:relative; width:100%; · Phone: height:110.00000000000001vh; padding:0px 0px 150px 0px
        - **Content** _frame_ `.framer-1dsc07u` — M 0,12055 390×783 · D 0,10388 1440×737
          - css: display:flex; flex-direction:column; gap:36px; height:min-content; padding:0px; position:relative; width:100%; · Phone: gap:0px
          - **CAR** _image_ `.framer-1l5dmgg` — M -42,12488 577×387 · D 428,10744 832×567
            - css: aspect-ratio:1.4675694939415538 / 1; height:var(--framer-aspect-ratio-supported, 702px); left:50%; position:absolute; top:310px; width:1030px; z-index:10; · Phone: height:423px; left:calc(50.00000000000002% - 631px / 2); top:430px; width:631px; z-index:4
            - computed(M): position:absolute; top:430px; zIndex:4; transform:matrix(0.913877, 0, 0, 0.913877, 51.3713, -15.1092)
            - asset: `assets/images/SSy3qmt0CmquDCHvdD4yQabgeMI.png` (1528×1009, fit fill)
            - fx: in-view: enter {scale:0.13, x:560, y:-100} -> visible [type=spring delay=0 stiffness=34 damping=103 mass=14.1]; exit {scale:0.13, x:560, y:-100}; once=False threshold=0.5
            - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
            - fx on Phone: in-view: enter {scale:0.43, x:340, y:-100} -> visible [type=spring delay=0 stiffness=34 damping=103 mass=14.1]; exit {scale:0.43, x:340, y:-100}; once=False threshold=0.5 | transformTemplate: None
          - **(unnamed)** _frame_ `.framer-qkait7` — M 0,12055 390×347 · D 0,10388 1440×251
            - css: display:flex; flex-direction:column; gap:39px; height:min-content; padding:77px 0px 77px 0px; position:relative; width:100%; z-index:1; · Phone: padding:67px 0px 67px 0px; z-index:10
            - computed(M): zIndex:10
            - **Heading and countdown** _frame_ `.framer-1nnzrce` — M 0,12122 390×213 · D 0,10465 1440×97
              - css: display:flex; flex-direction:column; gap:3px; height:min-content; padding:0px; position:relative; width:100%; · Phone: gap:28px
              - **Title** _text_ `.framer-g8jfqe` — M 0,12122 390×106 · D 0,10465 1440×40
                - css: height:auto; position:relative; width:100%
                - text: “The countdown begins” — font(M): Cormorant Upright 53px/53.053px w400 ls normal #f3ecba — font(D): Cormorant Upright 40px/40.04px w400 ls normal #f3ecba
              - **Countdown** _code-component: Countdown_ `.framer-1oaa3g2-container` — M 118,12256 155×34 · D 643,10508 155×34
                - css: height:auto; position:relative; width:auto
                - props: color=rgb(243, 236, 186); Date=2026-03-10T00:00:00.000Z; Style={"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "…; font={"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "34px", "fontStyle": "normal", "fontWeight": 5…; Label=rgb(243, 236, 186); UTC=0
              - **(unnamed)** _frame_ `.framer-12q03gj` — M 0,12318 390×17 · D 0,10545 1440×17
                - css: display:flex; flex-direction:row; gap:44px; height:min-content; padding:0px; position:relative; width:100%
                - computed(M): overflow:clip
          - **SKY** _image_ `.framer-g1vwms` — M -32,11998 456×986 · D 0,10388 1440×900
            - css: height:100vh; left:0px; position:absolute; right:0px; top:0px; z-index:0; · Phone: height:986px; left:-32px; right:-34px; top:-57px
            - computed(M): position:absolute; top:-57px; zIndex:0
            - asset: `assets/images/EdGEU12grE10PHMcGr2JDkUcYU.png` (2752×1536, fit fill)
          - **Names + Lanterns 2** _frame_ `.framer-1rq20ml` — M 0,12402 390×436 · D 0,10675 1440×450
            - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:122px 0px 122px 0px; position:relative; width:100%; · Phone: padding:63px 0px 63px 0px; z-index:1
            - computed(M): zIndex:1

## Components used (internal layer trees)

### Button — generated · `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/3hGMPhPSvAu5LMALezCl/9zZ3pDSWm7qNhrDfaYFj/EZuXxhgL1.js`
- variants: Section 1 (`FJ46gfTZ2`), Section 2 (`MeE7LEOpP`), Section 3 (`JbnpMq1o9`)
- editable props: Link: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **Section 1** _frame_ `.framer-10bgcqa` — M 0,5486 390×99 · D 0,4599 1440×99
    - link: {'$ref': 'i9HrUZDnv', '$expr': 'undefined'}
    - **Ellipse 2** _frame_ `.framer-1vsrqv2` — M 132,5472 126×126 · D 648,4577 143×143
      - computed(M): position:absolute; top:0px; zIndex:1; borderTopLeftRadius:100%; transform:matrix(0.953937, 0.316593, -0.316593, 0.953937, 0, 0)
      - fx: loop: to {rotate:360, scale:1.1} [type=tween duration=1 delay=0 ease=[0, 0, 1, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=False
    - **Ellipse 1** _frame_ `.framer-stgyg9` — M 162,5503 66×66 · D 687,4616 66×66
      - computed(M): position:absolute; top:17px; zIndex:1; borderTopLeftRadius:100%; transform:matrix(1, 0, 0, 1, -33, 0)
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}

### Mirror — generated · `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/5OyWF56VxJQYqiWTgnQa/HPcd19offGyWYNIkNlBx/a_Q6oz22n.js`
- variants: Desktop (`BVwCBy1TJ`), Phone (`rJHfDYEwg`)
- uses: Slideshow
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-m9xna6` — M 30,7131 330×583 · D 0,6277 1440×1035
    - **(unnamed)** _frame_ `.framer-1b8vhu9` — M 30,7130 330×584 · D 0,6277 1440×1035
      - **The frame** _image_ `.framer-4rlk9i` — M 0,7130 390×584 · D 375,6277 691×1035
        - computed(M): zIndex:1
        - asset: `assets/images/54JwjUrKR8txnFhN4dFmme3FzoQ.png` (506×758, fit fill)
      - **Slideshow** _code-component: Slideshow_ `` — M – · D –
        - props: Align=center; Arrows={"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 10, "arrowPadding": 20, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight":…; Auto Play=True; Radius=39; Direction=left; Draggable=False; Effects={"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}; Clipping={"fadeAlpha": 0, "fadeContent": false, "fadeInset": 0, "fadeWidth": 25, "overflow": false}; Gap=0; Interval=2; Items=1; Padding=0; paddingBottom=0; paddingLeft=0; paddingPerSide=False; paddingRight=0; paddingTop=0; Dots={"dotsActiveOpacity": 1, "dotsBackground": "rgba(0, 0, 0, 0.2)", "dotsBlur": 0, "dotsFill": "rgb(255, 255, 255)", "dotsGap": 7, "dotsInset":…; Content=[{"$expr": "_jsx(Image,{background:{alt:\"\",fit:\"fill\",intrinsicHeight:810,intrinsicWidth:540,pixelHeight:1349,pixelWidth:1080,sizes:\"26…; Current=0

### Slideshow — code · `../../framer-source/src/SlideShow/framerusercontent.com/modules/zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js`
- editable props: Content: Array; Direction: Enum = “{'$expr': 'Slideshow.defaultProps.direction'}”; Auto Play: Boolean = “True”; Interval: Number = “1.5”; Draggable: Boolean = “False”; Current: Number = “{'$expr': 'Slideshow.defaultProps.startFrom'}”; Effects: Object; Align: Enum = “center”; Items: Number = “{'$expr': 'Slideshow.defaultProps.itemAmount'}”; Gap: Number; Padding: FusedNumber = “0”; Radius: Number = “0”; Transition: Transition = “{'$expr': 'Slideshow.defaultProps.transitionControl'}”; Clipping: Object; Arrows: Object; Dots: Object
- Framer's stock Slideshow (v2) code component: infinite looping carousel of slot children with autoplay every `intervalControl` seconds, spring transition (`transitionControl`), optional drag, arrows (arrowOptions), progress dots (progressOptions), fade/clipping (fadeOptions), 3D effects (effectsOptions: scale/rotate/opacity/perspective for non-active slides), pauses when off-screen unless playOffscreen. Rebuild: Embla/Swiper/Keen with loop+autoplay, or a small custom Motion carousel.

### Thing to know - Info — generated · `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/AuOiKIYLdchWvTD9o7K6/uED3qvESM3fH6ZdmeKGt/OsVK1nfP_.js`
- variants: Desktop (`RKg0uWW9B`), Phone (`Qt4zKMLat`)
- editable props: Icon: ResponsiveImage; Title: String = “Hashtag”; Info: String = “While posting photos on social media please use the hashtag ”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-1ar8i4h` — M 79,9762 233×141 · D 239,9301 233×141
    - **(unnamed)** _frame_ `.framer-1x8nr7w` — M 95,9762 200×141 · D 256,9301 200×141
      - **ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1** _image_ `.framer-1jzdh0c` — M 136,9706 119×119 · D 320,9294 71×71
      - **Hashtag** _text_ `.framer-v0c8nb` — M 32,9841 327×48 · D 239,9373 234×38
        - text: “Hashtag / Hashtag” — font(M): Aboreto 40px/48px w400 ls normal #696b36 — font(D): Aboreto 32px/38.4px w400 ls normal #696b36
      - **#BadriKiDulhania** _text_ `.framer-1ilsgfh` — M 95,9905 200×54 · D 256,9419 200×29
        - text: “While posting photos on social media please use the hashtag - #BadriKiDulhania / While posting photos on social media please use the hashtag - #BadriKiDulhania” — font(M): Yaldevi 15px/18px w400 ls normal #696b36 — font(D): Yaldevi 12px/14.4px w400 ls normal #696b36

### withoutFramerUI — code · `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/bf5QJqmnaoqAd0g5WCDp/4xSHUpcBVBhnTLj8WyYM/Combined.js`
- `withoutFramerUI` code override (HOC): injects a <style> hiding `#__framer-badge-container` and the Framer editor bar. Not needed in a rebuild.

### Mantra 2 — generated · `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/bNvHUyujm7kavkZtSLZ7/8cxxWwscg5H37hV8TVBZ/YR50a2vE3.js`
- editable props: Mantra: String = “ॐ श्री गणेशाय नम”
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-1xvuffd` — M 133,972 124×23 · D 658,1221 124×23
    - computed(M): overflow:clip
    - **ॐ श्री गणेशाय नम** _text_ `.framer-q8es40` — M 133,972 124×23 · D 658,1221 124×23
      - text: “ॐ श्री गणेशाय नम” — font(M): Gotu 15px/22.5px w400 ls normal #f3ecba

### Groom's family names — generated · `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/fpCxWPJUf0A1ig9Lm8PA/KcA0jJV2VFZ2ARAhQlHA/Xr_Hx494q.js`
- variants: Desktop (`U543eEOLW`), Tablet (`tJrmyz9FV`), Phone (`txFgeW4EE`)
- editable props: Blessing of: String = “With the heavenly blessings of ”; Grandparents: String = “Smt. Lata Devi & Sm. Kamal Kapoor”; Parents: String = “Mrs. Reena & Mr. Rajiv Kapoor”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-175wcop` — M 0,1149 390×206 · D 0,1430 1440×256
    - computed(M): overflow:clip
    - **With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri** _text_ `.framer-3xglzy` — M 40,1187 310×20 · D 0,1468 1440×30
      - text: “With the heavenly blessings of  / With the heavenly blessings of ” — font(M): Cormorant Upright 20px/20px w400 ls -0.6px #f3ecba — font(D): Cormorant Upright 30px/30px w400 ls -0.9px #f3ecba
    - **With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri** _text_ `.framer-19djrwi` — M 40,1217 310×20 · D 0,1508 1440×30
      - text: “Smt. Sita Devi & Sm. Kamal Mittal / Smt. Sita Devi & Sm. Kamal Mittal” — font(M): Cormorant Upright 20px/20px w400 ls -0.6px #f3ecba — font(D): Cormorant Upright 30px/30px w400 ls -0.9px #f3ecba
    - **and** _text_ `.framer-1k1fru6` — M 179,1247 32×30 · D 696,1548 48×45
      - text: “—— / ——” — font(M): Cormorant Upright 20px/30px w400 ls -0.6px #f3ecba — font(D): Cormorant Upright 30px/45px w400 ls -0.9px #f3ecba
    - **Mrs. Lata & Mr. Kishore Kapoor** _text_ `.framer-ximwwv` — M 83,1287 225×30 · D 551,1603 337×45
      - text: “Mrs. Lata & Mr. Kishore Kapoor / Mrs. Lata & Mr. Kishore Kapoor” — font(M): Cormorant Upright 20px/30px w400 ls -0.6px #f3ecba — font(D): Cormorant Upright 30px/45px w400 ls -0.9px #f3ecba

### Event Card — generated · `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/gjcUzREGaPh2jC43bgRS/ZZ17pH4mEDYYaN0XtEmB/WI5oxQl6s.js`
- variants: Event Card - Desktop (`tsVqQQAfI`), Event Card - Phone (`AIjz9vwh9`), Tablet (`w9qUKjynT`)
- editable props: Event: String = “Mehendi”; Date: String = “Thursday, January 25th ”; Venue: String = “JW Mariott, Mussoorie”; Time: String = “6pm Onwards”; Cover: ResponsiveImage; Location: Link
- uses: sharedStyle
- **(unnamed)** _frame_ `` — M – · D –
  - **Event Card - Desktop ** _frame_ `.framer-1m1xn83` — M -93,2025 577×472 · D 235,2785 480×400
    - fx: presence: {opacity:0.001} -> {identity} [type=spring duration=0.4 bounce=0.2 delay=0]
    - **All elements** _frame_ `.framer-1ykmldp` — M -79,2070 548×427 · D 235,2798 480×374
      - **Event card** _frame_ `.framer-1v6so7i` — M -79,2070 549×427 · D 235,2798 480×374
        - **Cane border** _image_ `.framer-1bxsn5c` — M 31,2070 328×431 · D 328,2798 295×377
          - computed(M): borderTopLeftRadius:158.24px
          - **Flower** _image_ `.framer-1hwc4m2` — M 210,2005 198×211 · D 503,2768 155×165
            - computed(M): position:absolute; top:-65px
            - asset: `assets/images/FLSOOveTOLX34LMuvOegzZoZ2eo.png` (1094×1166, fit fill)
        - **Flower 2** _image_ `.framer-j2vp8w` — M -4,2350 194×201 · D 299,3037 127×135
          - computed(M): position:absolute; top:380.016px; transform:matrix(0.970296, -0.241922, 0.241922, 0.970296, 0, -84.0781)
          - asset: `assets/images/ndc7VHWOkcPiELsDteUplHBg.png` (1103×1174, fit fill)
          - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateY(-50%) ${t}`'}
      - **(unnamed)** _frame_ `.framer-1jdcvq6` — M -79,2160 548×312 · D 235,2894 480×195
        - computed(M): position:absolute; top:90px; zIndex:1
        - **Event name** _text_ `.framer-d9o4fp` — M 129,2210 133×42 · D 404,2894 142×45
          - text: “Mehendi / Mehendi / Mehendi” — font(M): Aboreto 28px/42px w400 ls normal #45a086 — font(D): Aboreto 30px/45px w400 ls normal #45a086
        - **(unnamed)** _frame_ `.framer-6bsqeg` — M -79,2321 548×101 · D 235,2985 480×104
          - **(unnamed)** _frame_ `.framer-1ag4aq` — M -79,2321 548×88 · D 235,2985 480×90
            - **Date and day** _text_ `.framer-inj5oz` — M -79,2339 548×17 · D 404,3008 142×14
              - text: “Thursday, January 25th  / Thursday, January 25th ” — font(M): Cormorant 17px/17px w400 ls normal #45a086 — font(D): Cormorant 14px/14px w400 ls normal #45a086
            - **Venue** _text_ `.framer-1lwecf7` — M -79,2357 548×17 · D 404,3023 142×14
              - text: “JW Mariott, Mussoorie / JW Mariott, Mussoorie” — font(M): Cormorant 17px/17px w400 ls normal #45a086 — font(D): Cormorant 14px/14px w400 ls normal #45a086
            - **Time** _text_ `.framer-g4ggot` — M -79,2375 548×17 · D 404,3038 142×14
              - text: “6pm Onwards / 6pm Onwards” — font(M): Cormorant 17px/17px w400 ls normal #45a086 — font(D): Cormorant 14px/14px w400 ls normal #45a086
          - **Location** _frame_ `.framer-udt5ln` — M -79,2409 548×13 · D 235,3075 480×14
            - **Map link** _text_ `.framer-1hdt68x` — M -79,2409 548×13 · D 235,3075 480×14
              - text: “See the route / See the route” — font(M): Cormorant 13px/13px w700 ls normal #e6d3ff — font(D): Cormorant 14px/14px w700 ls normal #e6d3ff

### sharedStyle — generated · `../../framer-source/src/LLOdYO6e3/framerusercontent.com/modules/oujaBZAKzhTq9rh4WOvX/AV2TFPAYsBDdiccRTHV8/LLOdYO6e3.js`

### Couple's message — generated · `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/hdON2lKAKFiWmxNNc46b/GoWgjoNtpTr2dvMN08jV/EwMieS7LX.js`
- variants: Variant 1 (`VM9yIq6SY`), Variant 2 (`CaaLAiDVm`), Variant 3 (`wnBX45izL`)
- editable props: Message: String = “We are both so delighted that you are able to join us in cel”
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-s06v3h` — M 60,6670 270×364 · D 300,5988 840×192
    - computed(M): overflow:clip
    - **We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and has touched us both deeply. We would like to take this opportunity to thank everyone most sincerely for their kindness. We are looking forward to see you at the wedding.** _text_ `.framer-ijl5j3` — M 60,6670 270×364 · D 300,6019 840×130
      - text: “We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and ” — font(M): Yaldevi 20px/26px w400 ls normal #fbede2

### CTA - 1 — generated · `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/hnEEKf2QgtWvcvQOrCPy/EhWHJrIJj5O7KT8WG6l2/LaZ7mwlwJ.js`
- variants: Desktop (`lr8le1kO5`), Phone (`XUwHzQMHS`)
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-1x9ovf3` — M 0,5056 390×420 · D 0,4320 1440×269
    - computed(M): overflow:clip
    - **join our journey** _text_ `.framer-78j2p3` — M 17,5256 357×116 · D 481,4337 479×162
      - text: “See the route / See the route” — font(M): Aboreto 50px/57.87px w400 ls normal #dcdda6 — font(D): Aboreto 70px/81.018px w400 ls normal #dcdda6
    - **Click to open the map** _text_ `.framer-131sa28` — M -44,5408 479×24 · D 481,4535 479×24
      - text: “Click to open the map” — font(M): Yaldevi 20px/24px w400 ls normal #dadca3

### Join us — generated · `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/iJHZkxiIuQMbeeGiDFEk/RQe783BDkZUQetGL9dio/QgMbyvyd3.js`
- variants: Desktop (`bAmhJlmUV`), Phone (`Q5T22NMeC`)
- editable props: Join us: String = “You to join us in the wedding celebrations of”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-ky7q6d` — M -28,1538 446×31 · D 497,1822 446×31
    - computed(M): overflow:clip
    - **You to join us in the wedding celebrations of** _text_ `.framer-1sgfkcc` — M -27,1542 445×20 · D 498,1821 445×30
      - computed(M): position:absolute; top:14.875px; transform:matrix(1, 0, 0, 1, -222.5, -10)
      - text: “You to join us in the wedding celebrations of / You to join us in the wedding celebrations of” — font(M): Cormorant Upright 20px/20px w400 ls -1px #f3ecba — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #f3ecba
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translate(-50%, -50%) ${t}`'}

### CTA - 3 — generated · `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/jsIPNRoNVDbm8lvr1IQM/4zdQjIMfq1T6ExQMwafb/uLaYJJx25.js`
- variants: Desktop (`rfiMFH_Cu`), Phone (`ajdNH6oKk`)
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-12yuojt` — M 0,11213 390×381 · D 0,9675 1440×302
    - **CTA - 1** _frame_ `.framer-ajbebj` — M -118,11232 627×343 · D 407,9675 627×302
      - computed(M): overflow:clip
      - **join our journey** _text_ `.framer-1lynk1q` — M -118,11242 627×243 · D 407,9725 627×162
        - text: “Follow  / the action / Follow  / the  / action” — font(M): Aboreto 70px/81.018px w400 ls normal #696b36
      - **Click to open the map** _text_ `.framer-1tv2weq` — M -44,11521 479×24 · D 481,9923 479×24
        - text: “Click to open our Instagram page” — font(M): Yaldevi 20px/24px w400 ls normal #696b36

### Bride's family names — generated · `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/mATPsWM7ziU51gUFH98l/8CIiMIE96DgPzSizPILO/ATw0jP31y.js`
- variants: Desktop (`wkFtyVQ7o`), Tablet (`xegNn3FSd`), Phone (`L0bJxYHja`)
- editable props: Relation: String = “Daughter of”; Parents: String = “Mrs. Reena & Mr. Kamal Mittal,”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-yerj29` — M 0,1846 390×179 · D 0,2440 1440×209
    - computed(M): overflow:clip
    - **(unnamed)** _frame_ `.framer-f11cs3` — M 0,1878 390×49 · D 0,2472 1440×69
      - **You to join us in the wedding celebrations of** _text_ `.framer-fsyar` — M 0,1878 390×20 · D 0,2472 1440×30
        - text: “Daughter of / Daughter of” — font(M): Cormorant Upright 20px/20px w400 ls -1px #f3ecba — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #f3ecba
      - **You to join us in the wedding celebrations of** _text_ `.framer-10pnu1m` — M 0,1907 390×20 · D 0,2511 1440×30
        - text: “Mrs. Reena & Mr. Kamal Mittal, / Mrs. Reena & Mr. Kamal Mittal,” — font(M): Cormorant Upright 20px/20px w400 ls -1px #f3ecba — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #f3ecba
    - **You to join us in the wedding celebrations of** _text_ `.framer-12rhqe6` — M 0,1973 390×20 · D 0,2587 1440×30
      - text: “On the following events / On the following events” — font(M): Cormorant Upright 20px/20px w400 ls -1px #f3ecba — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #f3ecba

### Audio — code · `../../framer-source/src/SlideShow/framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js`
- editable props: Source: Enum;  : String;  : File; Playing: Boolean; Loop: Boolean; Progress: Number; volume: Number; Progress: Color = “{'$expr': 'Audio.defaultProps.progressColor'}”; Track: Color = “{'$expr': 'Audio.defaultProps.trackColor'}”; Player: Color = “{'$expr': 'Audio.defaultProps.background'}”; Font: None; gap: Number; Play/Pause: Boolean; Track: Boolean; Time: Boolean; On Leave: Boolean; On Play: Enum; onPlay: EventHandler; onPause: EventHandler; onEnd: EventHandler; onTimeUpdate: EventHandler
- Framer's stock Audio player (default-utils). Renders a <div> (background colour, padding, radius) containing `<audio class='framer-audio' preload='metadata' loop>` and a 16px play/pause SVG icon (no track/time in these templates: showTrack=false, showTime=false). Starts paused (`playing:false`; autoplay is blocked anyway); clicking the icon toggles `audio.play()`/`pause()`; `pauseOnExit:true` pauses it when the player scrolls out of view (the player sits in a sticky 'Music' frame so it stays in view); `onPlayGlobalPauseOption` 'continue'. Rebuild: a fixed round button toggling a looping <audio>.

### CTA - Instagram — generated · `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/qdDLNlYA1jYcqycfKg78/PZsmwJM9RYENv9mtSzmQ/zqB219G43.js`
- uses: CTA - 2
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-zhx63x` — M 0,7924 390×302 · D 0,7522 1440×302
    - **CTA - 2** _component: CTA - 2_ `` — M – · D –
      - props: Variant=kDcaosY36

### CTA - 2 — generated · `../../framer-source/src/bMSELzOfJ/framerusercontent.com/modules/CAYlJEtsdIJh39cSI95x/9npA7VwvCKleSurPfUCE/bMSELzOfJ.js`
- variants: Desktop (`kDcaosY36`), Phone (`rlzkd_xq1`)
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-1jww7zj` — M 0,7924 390×302 · D 0,7522 1440×302
    - **CTA - 1** _frame_ `.framer-1qcl0cs` — M 0,7924 390×302 · D 0,7522 1440×302
      - computed(M): overflow:clip
      - **join our journey** _text_ `.framer-gkvj1z` — M -44,7974 479×162 · D 481,7572 479×162
        - text: “Please / rsvp” — font(M): Aboreto 70px/81.018px w400 ls normal #fbede2
      - **Click to open the map** _text_ `.framer-1oxcjh8` — M -44,8172 479×24 · D 481,7770 479×24
        - text: “Click to message on WhatsApp” — font(M): Yaldevi 20px/24px w400 ls normal #fbede2

### Bride & Groom — generated · `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/rne62KFt1CUfJGZbVeaw/rbESGVHj3RSl7IcbSDf5/zy6YBh8Kk.js`
- variants: Desktop (`Y6unreR3_`), Tablet (`p1zFxwbGv`), Phone (`uByGehVIJ`)
- editable props: Name 1: String = “Abhishek”; Name 2: String = “Kanika”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-1p3qhwc` — M 0,1579 390×257 · D 0,1863 1440×568
    - **Aaditya** _text_ `.framer-11ag0sw` — M 73,1579 243×104 · D 459,1863 521×210
      - text: “Abhishek / Abhishek” — font(M): Cormorant Upright 70px/133.07px w400 ls normal #f3ecba — font(D): Cormorant Upright 150px/285.15px w400 ls normal #f3ecba
    - **&** _text_ `.framer-rtadh1` — M 169,1683 53×77 · D 661,2073 117×172
      - text: “& / &” — font(M): Cormorant Upright 70px/77px w400 ls normal #f3ecba — font(D): Cormorant Upright 156px/171.6px w400 ls normal #f3ecba
    - **Veera** _text_ `.framer-13k4cyv` — M 98,1760 193×76 · D 513,2244 414×186
      - text: “Kanika / Kanika” — font(M): Cormorant 70px/42.07px w400 ls normal #f3ecba — font(D): Cormorant 150px/90.15px w400 ls normal #f3ecba

### withoutFramerBadge — code · `../../framer-source/src/Badge/framerusercontent.com/modules/VYwjUw0JbT5Xc6oJafh8/AoLWWVDKeyme3FruyPQ5/Badge.js`
- `withoutFramerBadge` code override: injects CSS hiding the 'Made in Framer' badge. Not needed in a rebuild.

### Countdown — code · `../../framer-source/src/SlideShow/framerusercontent.com/modules/YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js`
- editable props: Date: Date = “{'$expr': 'defaultDate.toISOString()'}”; UTC: Number = “0”; Style: Object; font: Font; color: Color = “#999”; Label: Color = “rgba(153,153,153,0.5)”; onComplete: EventHandler
- Benjamin den Boer's Countdown. `difference = new Date(date).setUTCHours(pickTime) - now`; re-renders every second (setTimeout aligned to the next whole second); renders `<p>` with days/hours/minutes(/seconds) and either ':' separators (labelType=true) or custom labels D/H/M/S (labelType=false) coloured with labelColor; tabular-nums; when the date has passed it renders the literal string `00:00:00:00`. Hidden (visibility) until first client render.

### Smooth Scroll — code · `../../framer-source/src/SmoothScroll_Prod/framerusercontent.com/modules/Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js`
- editable props: Intensity: Number = “10”
- Framer-University 'Smooth Scroll' code component. Instantiates Lenis 1.1.9 (`new Lenis({duration: intensity/10})`, so intensity 10 -> duration 1.0s), drives it with a requestAnimationFrame loop, scrolls to top on mount, stops Lenis when any element has `data-frameruni-stop-scroll` or <html> has overflow:hidden (MutationObserver), adds `data-lenis-prevent` to every element with overflow:auto, and hijacks same-page #anchor links to `lenis.scrollTo(hash, {offset: -scrollMarginTop})`. Injects CSS: `html.lenis{height:auto}`, `.lenis.lenis-smooth{scroll-behavior:auto!important}`, `.lenis.lenis-stopped{overflow:hidden}`. Rebuild: `new Lenis({ duration: 1 })` + rAF loop (or lenis/react).

### Couple's names 3 — generated · `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/zyX0DZlmDtgot9zz7Zhi/sJAO83V0dx5DavBvLQRx/k93GxDdn1.js`
- variants: Desktop (`d1Du4aaDJ`), Tablet (`ob_Q571Kt`), Phone (`JVaPFRTrc`)
- editable props: Name 1: String = “ABHISHEK”; Name 2: String = “KANIKA”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-1xz1od8` — M 0,70 390×147 · D 0,128 1440×200
    - **(unnamed)** _frame_ `.framer-ti6z94` — M 54,70 282×60 · D 485,128 471×60
      - fx: appear(on load, optimized): {rotate:12, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0]
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “ABHISHEK”
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “ABHISHEK”
    - **(unnamed)** _frame_ `.framer-pw26en` — M 141,130 108×27 · D 629,198 182×60
      - fx: appear(on load, optimized): {rotate:15, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0]
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “WEDS”
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “WEDS”
    - **(unnamed)** _frame_ `.framer-8cgar` — M 84,157 222×60 · D 535,268 370×60
      - fx: appear(on load, optimized): {rotate:-10, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0]
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “KANIKA”
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “KANIKA”

### Watermark — generated · `../../framer-source/src/KHQgVYK_f/framerusercontent.com/modules/9385S7VAUetG1ggUmXL4/hGAkpfybG30whn3MqLVP/KHQgVYK_f.js`
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-15br9zz` — M 24,502 343×77 · D 991,449 327×73
    - computed(M): borderTopLeftRadius:38.81px
    - fx: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
    - **Missing Piece Logo** _image_ `.framer-1ecq5nh` — M -30,502 446×77 · D 940,449 423×73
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
