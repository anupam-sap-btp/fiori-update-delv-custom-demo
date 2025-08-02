sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/m/MessageToast"],
  (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("delvdemo.controller.View1", {
      onInit() {
        this.getView().byId("btnSave").setVisible(false);
        // var oModel = this.getView().getModel();
        // Load business partner '12300001' as example
        // var sPath = "/A_OutbDeliveryHeader('80000013')";
        // var sPath1 = "/A_OutbDeliveryHeader('80000012')";
        // debugger;
        // this.getView().byId("smartForm").bindElement({ path: sPath, parameters: {
        //     expand: "to_YY1_Haulier_DLH,to_DeliveryDocumentItem,to_DeliveryDocumentPartner,to_DeliveryDocumentPartner/to_Address"
        //   } });
        // this.getView().byId("vl1").bindElement({ path: sPath1, parameters: {
        //     expand: "to_YY1_Haulier_DLH,to_DeliveryDocumentItem,to_DeliveryDocumentPartner,to_DeliveryDocumentPartner/to_Address"
        //   } });
        // this.getOwnerComponent().getModel().bindContext({ path: sPath1, parameters: {
        //     expand: "to_YY1_Haulier_DLH,to_DeliveryDocumentItem"
        //   } });
      },
      onPressFetch: function (oEvt) {
        debugger;
        let deliveryNumber = this.byId("inputDelv").getValue();
        let sPath = "/A_OutbDeliveryHeader('" + deliveryNumber + "')";
        this.getView().byId("btnSave").setVisible(false);
        this.getView().byId("smartForm").setEditable(false);
        this.getView().byId("smartForm").bindElement({
            path: sPath,
            parameters: {
              expand:
                "to_YY1_Haulier_DLH,to_DeliveryDocumentItem,to_DeliveryDocumentPartner,to_DeliveryDocumentPartner/to_Address",
            },
            events: {
              dataRequested: function () {
                // Optional: show busy indicator
                this.getView().setBusy(true);
              }.bind(this),
              dataReceived: function (oEvent) {
                // Data fetch complete (success or error)
                this.getView().setBusy(false);

                const oData = oEvent.getParameter("data");
                if (!oData) {
                  MessageToast.show("No data found or error occurred.");
                } else {
                  // Do your post-data logic here
                  console.log("Data fetched:", oData);
                }
              }.bind(this),
            },
          });
        this.getView().byId("vl1").bindElement({
            path: sPath,
            parameters: {
              expand:
                "to_YY1_Haulier_DLH,to_DeliveryDocumentItem,to_DeliveryDocumentPartner,to_DeliveryDocumentPartner/to_Address",
            },
          });
      },
      clickedToggle: function (oEvt) {
        debugger;
        if (this.getView().byId("smartForm").getEditable() === true) {
          this.getView().byId("btnSave").setVisible(true);
        } else {
          this.getView().byId("btnSave").setVisible(false);
        }
      },
      getFirstBaseUnit: function (aItems, aCustom) {
        debugger;
        let oModel = this.getOwnerComponent().getModel();

        if (aItems && aItems.length > 0) {
          let deliveryNumber = this.getView().byId("inputDelv").getValue();
          let oData = oModel.getProperty(
            "/A_OutbDeliveryPartner(PartnerFunction='SH',SDDocument='" +
              deliveryNumber +
              "')/to_Address/FullName"
          );
          // let oData = oModel.getProperty( "/" + aItems[0] + "/to_Address/FullName");

          // let oData = oModel.getProperty( "/" + aItems[0] + "/Material");
          return oData || "";
        }
        return null;
      },
      getShipToName: function (aItems, aCustom) {
        debugger;
        let oModel = this.getView().getModel();

        if (aItems && aItems.length > 0) {
          let deliveryNumber = this.getView().byId("inputDelv").getValue();
          let oData = oModel.getProperty(
            "/A_OutbDeliveryPartner(PartnerFunction='SH',SDDocument='" +
              deliveryNumber +
              "')/to_Address/FullName"
          );
          // let oData = oModel.getProperty( "/" + aItems[0] + "/to_Address/FullName");

          // let oData = oModel.getProperty( "/" + aItems[0] + "/Material");
          return oData || "";
        }
        return "—";
      },
      onSave: function (oEvt) {
        debugger;
        let deliveryNumber = this.getView().byId("inputDelv").getValue();
        let plate = this.getView().byId("SFsf4").getValue();
        let haulier = this.getView().byId("SFsf5").getValue();

        const oModel = this.getView().getModel(); // assuming default ODataModel
        const sPath = this.getView()
          .byId("smartForm")
          .getBindingContext()
          .getPath();

        const oUpdatedData = {
          YY1_Haulier_DLH: haulier,
          YY1_LicensePlate_DLH: plate,
        };

        var that = this;
        oModel.update(sPath, oUpdatedData, {
          merge: true,
          headers: {
            "If-Match": "*" 
          },
          success: function () {
            sap.m.MessageToast.show("Delivery updated successfully");
            that.getView().byId("smartForm").setEditable(false);
          },
          error: function (oError) {
            sap.m.MessageBox.error("Update failed. Please check logs.");
          },
        });
      },
    });
  }
);
