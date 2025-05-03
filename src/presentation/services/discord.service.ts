import { envs } from "../../config";

export class DiscordService {
    constructor() { }

    private readonly discordWebHookUrl: string = envs.DISCORD_WEBHOOK_URL;

    async notify(message: string) {
        const body = {
            content: message,
            // embeds: [
            //     {
            //         image: {
            //             url: 'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExdXgyN2F5ejJtb255aDRubWVtb2doZ2Y2Mm4xejhibzNpcXY0c3ZkNSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/nxixvW5krNTKLVOKDp/giphy.gif'
            //         }
            //     }
            // ]
        }

        const response = await fetch(this.discordWebHookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });

        if (!response.ok) {
            console.log('Error sending message to discord');
            return false;
        }

        return true;
    }
}