import axios from "axios";
import { Request, Response } from "express";
import crypto from "crypto";
import RedisModule from "../shared/infra/redis.module";

const DEFAULT_EXPIRATION = 3600;

const redis = new RedisModule();

const getAllPhotos = async (req: Request, res: Response) => {
  const photos = await redis.get("photos");

  if (photos) {
    console.log("Data retrieved from Redis Cache");
    return res.json(JSON.parse(photos));
  }

  const data = await axios
    .get("https://jsonplaceholder.typicode.com/photos", {
      params: { albumId: 1 },
    })
    .then((response) => response.data);

  await redis.set("photos", JSON.stringify(data), DEFAULT_EXPIRATION);

  return res.json(data);
};
const getSinglePhoto = async (req: Request, res: Response) => {
  const id = req.params.id ?? 1;
  const data = await axios
    .get(`https://jsonplaceholder.typicode.com/photos/${id}`)
    .then((response) => response.data);

  return res.json(data);
};

const sendMessage = async (req: Request, res: Response) => {
  const { message, id } = req.body || {};

  let channel = RedisModule.GetChannelNameFromId(1);

  if (!message && !id) {
    return res.status(400).json({ error: "Message & id is required" });
  }
  console.log(`Publishing message to Redis channel: ${channel}`, message);

  await redis.publish(channel, message);

  return res.json({
    status: "Message sent to Redis channel",
    message: message,
  });
};

export { getAllPhotos, getSinglePhoto, sendMessage };
