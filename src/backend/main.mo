import Map "mo:core/Map";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";

actor {
  type MenuOrder = {
    name : Text;
    phone : Text;
    menuItem : Text;
    message : Text;
  };

  module MenuOrder {
    public func compare(o1 : MenuOrder, o2 : MenuOrder) : Order.Order {
      Text.compare(o1.name, o2.name);
    };
  };

  type ContactMessage = {
    name : Text;
    phone : Text;
    message : Text;
  };

  module ContactMessage {
    public func compare(cm1 : ContactMessage, cm2 : ContactMessage) : Order.Order {
      Text.compare(cm1.name, cm2.name);
    };
  };

  let orders = Map.empty<Text, MenuOrder>();
  let contactMessages = Map.empty<Text, ContactMessage>();

  public shared ({ caller }) func submitOrder(name : Text, phone : Text, menuItem : Text, message : Text) : async () {
    let order : MenuOrder = {
      name;
      phone;
      menuItem;
      message;
    };
    orders.add(name, order);
  };

  public shared ({ caller }) func submitContactMessage(name : Text, phone : Text, message : Text) : async () {
    let contactMessage : ContactMessage = {
      name;
      phone;
      message;
    };
    contactMessages.add(name, contactMessage);
  };

  public query ({ caller }) func getAllOrders() : async [MenuOrder] {
    orders.values().toArray().sort();
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage] {
    contactMessages.values().toArray().sort();
  };

  public query ({ caller }) func getOrder(name : Text) : async MenuOrder {
    switch (orders.get(name)) {
      case (null) { Runtime.trap("Order does not exist") };
      case (?order) { order };
    };
  };
};
