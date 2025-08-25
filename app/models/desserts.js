import { client, ObjectId } from "../.server/mongo";

let db = client.db("desserts");
let collection = db.collection("desserts");

export async function getDesserts() {
  return collection.find().toArray();
}

export async function addDessert(dessert) {
  return collection.insertOne(dessert);
}

export async function removeDessert(id) {
  return collection.deleteOne({ _id: new ObjectId(id) });
}

export async function updateDessert(id, updateData) {
  return collection.updateOne({ _id: new ObjectId(id) }, { $set: updateData });
}
export async function getDessertById(id) {
  return collection.findOne({ _id: new ObjectId(id) });
}
