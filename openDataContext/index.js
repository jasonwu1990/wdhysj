var e = require("./render/dataDemo"),
  t = e.getWXFriendRankData,
  a = e.friendRankData,
  n = require("./render/style"),
  r = (n.defaultModifyStyle, n.customRankStyle),
  i = require("./render/template"),
  o = (i.setCustomDefaultRankTemplate, i.setCustomItemBgRankTemplate),
  l = i.getUserInfo,
  s = require("./engine").default,
  u = GameGlobal.wx || GameGlobal.tt || GameGlobal.swan,
  d = u.getSharedCanvas().getContext("2d");

function f() {
  s.clear(), s.init(o(a), r), s.layout(d)
}
u.onMessage((function(e) {
  console.log("wx==> <onMessage> ==>" + JSON.stringify(e)), "engine" === e.type && "viewport" === e.event && function(e) {
    s.updateViewPort({
      x: e.x,
      y: e.y,
      width: 900,
      height: 960
    })
  }(e), l((function(e) {
    t(["wx_friend_lvl_rank"], f)
  }))
}));