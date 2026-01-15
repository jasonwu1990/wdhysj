Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.defaultModifyStyle = exports.customRankStyle = void 0;
exports.defaultModifyStyle = {
  container: {
    width: "100%",
    height: "88%",
    borderRadius: 12
  },
  header: {
    width: "100%",
    height: "10%",
    flexDirection: "column",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderBottomWidth: .5,
    borderColor: "rgba(0, 0, 0, 0.3)"
  },
  title: {
    width: "10%",
    height: "100%",
    fontSize: 35,
    lineHeight: 80,
    textAlign: "center",
    fontWeight: "bold",
    borderBottomWidth: 6,
    borderColor: "#000000"
  },
  rankList: {
    width: "100%",
    height: "100%",
    backgroundColor: "#ffffff",
    borderRadius: 12
  },
  list: {
    width: "100%",
    height: "88%",
    backgroundColor: "#ffffff",
    marginTop: 30,
    borderRadius: 12
  },
  listTips: {
    width: "100%",
    height: "12%",
    lineHeight: 90,
    textAlign: "center",
    fontSize: 25,
    color: "rgba(0,232,12,1)",
    backgroundColor: "#ffffff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(0, 0, 0, 1)"
  },
  listItem: {
    backgroundColor: "rgba(110, 52, 170, 0.3)",
    width: "100%",
    height: "10%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 12
  },
  listItemOld: {
    backgroundColor: "#ffffff",
    borderRadius: 12
  },
  listItemUserData: {
    width: "75%",
    height: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start"
  },
  listItemName: {
    width: "25%",
    height: 100,
    fontSize: 18,
    lineHeight: 100,
    marginLeft: 20
  },
  listItemScore: {
    width: "10%",
    height: 100,
    fontSize: 19,
    fontWeight: "bold",
    paddingRight: 30,
    lineHeight: 100,
    textAlign: "left",
    marginLeft: 30,
    color: "red",
    textStrokeWidth: 8,
    textStrokeColor: "#f3f3f3"
  },
  scoreNum: {
    width: "25%",
    height: 100,
    fontSize: 18,
    fontWeight: "bold",
    paddingRight: 30,
    lineHeight: 100,
    textAlign: "left",
    marginLeft: 80,
    color: "red",
    textStrokeWidth: 8,
    textStrokeColor: "#f3f3f3"
  },
  listItemNum: {
    width: 100,
    height: 80,
    fontSize: 30,
    fontWeight: "bold",
    color: "#452E27",
    lineHeight: 100,
    textAlign: "center",
    textStrokeWidth: 8,
    textStrokeColor: "red"
  },
  listHeadImg: {
    borderRadius: 20,
    width: 70,
    height: 70
  }
};
exports.customRankStyle = {
  container: {
    width: "94%",
    height: "100%",
    backgroundColor: "#f2e7d4",
    alignItems: "center"
  },
  rankAreaList: {
    width: "100%",
    height: "100%",
    backgroundColor: "#f2e7d4"
  },
  scrollviewlist: {
    width: "100%",
    height: "83%",
    alignItems: "center",
    borderRadius: 12
  },
  myRankItem: {
    backgroundColor: "rgba(0, 0, 0, 0)",
    width: "100%",
    height: 115,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 12,
    paddingTop: 10,
    paddingBottom: 10,
    marginTop: 5,
    marginBottom: 5
  },
  listItem: {
    backgroundColor: "rgba(0, 0, 0, 0)",
    width: "100%",
    height: 115,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 12,
    paddingTop: 10,
    paddingBottom: 10,
    marginTop: 5,
    marginBottom: 5
  },
  listItemNumImg: {
    marginLeft: 3,
    borderRadius: 6,
    width: 75,
    height: 52,
    middle: 0
  },
  listItemNum: {
    width: 80,
    height: 80,
    fontSize: 30,
    fontWeight: "bold",
    color: "#9e604b",
    lineHeight: 80,
    textAlign: "center",
    middle: 0
  },
  listRankItemBg: {
    position: "absolute",
    borderRadius: 6,
    width: "100%",
    height: "115",
    top: 0,
    left: 0
  },
  listHeadIcon: {
    borderRadius: 10,
    width: 65,
    height: 65,
    left: -20,
    middle: 0
  },
  listItemScore: {
    fontSize: 50,
    marginLeft: 10,
    width: 100,
    height: 100,
    lineHeight: 100,
    textAlign: "middle",
    middle: 0
  },
  scoreNum: {
    width: "10%",
    height: 100,
    fontSize: 26,
    paddingRight: 80,
    lineHeight: 100,
    textAlign: "middle",
    color: "#88464c",
    middle: 0
  },
  listItemName: {
    width: "25%",
    height: 100,
    fontSize: 26,
    color: "#88464c",
    textAlign: "left",
    lineHeight: 100,
    middle: 0,
    left: -40
  },
  listScoreUnit: {
    opacity: .5,
    color: "#000000",
    fontSize: 20,
    height: 100,
    lineHeight: 100,
    marginLeft: 8
  },
  listTips: {
    width: "100%",
    height: "10%",
    lineHeight: 90,
    textAlign: "center",
    alignItems: "center",
    marginTop: 15,
    fontSize: 30,
    color: "yellow",
    backgroundColor: "rgba(243,0,253,0.2)",
    borderRadius: 12,
    borderWidth: 10,
    borderColor: "rgba(162, 12, 168, 1)"
  }
};