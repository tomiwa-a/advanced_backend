import * as redis from "redis";
import crypto from "crypto";

export default class RedisModule {
  public redisClient: redis.RedisClientType;
  constructor() {
    console.log("Initializing Redis Client...");
    this.redisClient = redis.createClient();
  }

  public async get(key: string): Promise<string | null> {
    await this.redisClient.connect();
    return await this.redisClient.get(key);
  }

  public async set(key: string, value: string, expirationInSeconds?: number) {
    await this.redisClient.connect();
    if (expirationInSeconds) {
      await this.redisClient.setEx(key, expirationInSeconds, value);
    } else {
      await this.redisClient.set(key, value);
    }
  }

  public async subscribe(channel: string, callback: (message: string) => void) {
    let subscriber = this.redisClient.duplicate();
    await subscriber.connect();
    await subscriber.subscribe(channel, (message) => {
      callback(message);
    });
  }

  public async publish(channel: string, message: string) {
    await this.redisClient.connect();
    await this.redisClient.publish(channel, message);
  }

  public static GetChannelNameFromId(id: number | string): string {
    return crypto.createHash("sha256").update(`channel_${id}`).digest("hex");
  }
}
