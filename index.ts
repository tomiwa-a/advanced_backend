import express, { Application } from "express";
import RedisModule from "./src/shared/infra/redis.module";
require("dotenv").config();

import redisRouter from "./src/redis/redis.routes";

const app: Application = express();
const PORT: number = process.env.PORT ? parseInt(process.env.PORT) : 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/redis", redisRouter);

app.listen(PORT, (): void => {
  console.log(`Server is running on port ${PORT}`);

  let channelIds: (string | number)[] = ["*", 1, 2];
  const redis = new RedisModule();
  channelIds.forEach(async (id) => {
    let channel = RedisModule.GetChannelNameFromId(id);
    await redis.subscribe(channel, (message: string) => {
      console.log(`Received message from channel ${channel}:`, message);
    });
  });
});
