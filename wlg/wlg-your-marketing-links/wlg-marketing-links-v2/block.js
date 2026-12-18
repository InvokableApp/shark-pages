(function () {
/* WLG Shark's campaign list for the rep app's My funnels screen (platform/src/lib/rep-hub.mjs reads this SYS;
   it is not a page). Without it the system's My funnels screen draws no cards at all.
   Copied from Marketing Shark | MLM's hub (its Life insurance section only; Jeff, 2026-12-18: "we can pull some funnels
   from marketing shark, the insurance ones, to fill this system"). The pages: MLMSHARK/campaigns/insurance/build-pages.mjs
   --system wlg; the funnels: platform migration 1653.
   The cards' names are the keys of systems.rep_app.link_filters.items (platform migration 1657): rename both together.
   No carrier name anywhere here: the rep sees these words. */
var SYS = {
  appTitle:   'WLG Shark',
  themeColor: '#0B2A66',
  nameCv: 'wlg_rep_first_name',
  training: null,
  domainCv: 'wlg_main_url',
  howtoDomainCv: 'wlg_main_url',
  groups: [
    /* Every rep, licensed or not (Joe 2026-12-18: "a one pager that explains the Worre Life Group ... invites people to get on
       a live session"): the opportunity page, platform migration 1661. */
    { label:"The business", items:[
      { slug:"wlg-opportunity-overview", icon:"users", platformOnly:true,
        name:"Opportunity Overview",
        tease:"Why insurance, why Worre Life Group, and this week's call",
        desc:"A swipe-through page for anyone curious about the work: why life insurance is worth a look, why Worre Life Group, how people get licensed, and a button to join this week's opportunity call. When someone taps to talk or to get started you get an alert." } ] },
    /* Only reps who gave a license number at setup (needs: platform 1650 and 1657, rep-hub.mjs): the cards and the pages. */
    { label:"Life insurance", needs:"wlg_license_number", items:[
      { slug:"wlg-funeral-cost", icon:"quiz", platformOnly:true,
        name:"Funeral Cost Check",
        tease:"A one minute funeral cost quiz that sells final expense",
        guides:[ { label:"The Family Info Keeper, the bonus you send when they ask", path:"wlg-funeral-cost-bonus" } ],
        desc:"Five questions show a typical funeral cost, what's set aside and what's left for the family. When they ask for the free Family Info Keeper you get an alert with your message written, and they can pick a time to talk." },
      { slug:"wlg-keep-the-house", icon:"quiz", platformOnly:true,
        name:"Keep the House Check",
        tease:"A one minute mortgage quiz that sells mortgage protection",
        guides:[ { label:"The Home & Family Info Keeper, the bonus you send when they ask", path:"wlg-keep-the-house-bonus" } ],
        desc:"Six questions show how much cover would pay off their house and what they already have. When they ask for the free Home & Family Info Keeper you get an alert with your message written, and they can pick a time to talk." },
      { slug:"wlg-iul-check", icon:"quiz", platformOnly:true,
        name:"The IUL Check",
        tease:"A plain two minute check that leads to term or IUL",
        guides:[ { label:"The Term vs. IUL comparison, the bonus you send when they ask", path:"wlg-iul-check-bonus" } ],
        desc:"IUL explained in plain words, then six questions that say whether it's worth a closer look or term fits better. When they ask for the free comparison you get an alert with your message written, and they can pick a time to talk." },
      { slug:"wlg-next-step", icon:"quiz", platformOnly:true,
        name:"The Next Step Check",
        tease:"A career quiz that leads to your insurance team",
        guides:[ { label:"The License Checklist, the bonus you send when they ask", path:"wlg-next-step-bonus" } ],
        desc:"Eight questions for people who've done network marketing: is a licensed insurance career a fit? Some are told it isn't. When they ask for the free License Checklist you get an alert with your message written." } ]}
  ]
};
})();
