import { io } from "../IO/message.js";



class loadGame extends io {
    constructor() {
        super();
        /**
         * @start load assets of game.
         */
        this.assetStartGame();
        this.createGameConfig(); // => khởi động game

    }

    e = (msg = 'Có lỗi xẩy ra, vui lòng thử lại.') => {
        return this.chipi(msg);
    }

    AwaitLoadSheet = async () => {
        let src = this.srcSheet || [];
        if(!src.length) return;

        await Promise.all(src.map(async (element) => {
            try {
                let list = await fetch('./assets/sheet/' + element + '.json');
                let ct = list.headers.get('content-type') || '';
                if(!list.ok || ct.includes('text/html')) return;
                let json = await list.json();
                let sheet = json.frames;
                let bigImg = json.meta && json.meta.image;
                if(!sheet || !bigImg) return;
                PIXI.Texture.from('./assets/sheet/' + bigImg + '', {
                    resourceOptions: {
                        createBitmap: true,
                    },
                });
                for (let i in sheet) {
                    let obj = sheet[i].frame;
                    let name2 = i.replace('.png', '');
                    let rotated = sheet[i].rotated;
                    let trimmed = sheet[i].trimmed;
                    let check = this.listBigSheet.find(e => e.n == name2);
                    if (check) continue;

                    let frameInfo = {
                        n: name2,
                        t: bigImg,
                        origin: sheet[i].spriteSourceSize,
                        rotated: rotated,
                        trimmed: trimmed,
                    };

                    frameInfo.x = obj.x;
                    frameInfo.y = obj.y;
                    frameInfo.w = obj.w;
                    frameInfo.h = obj.h;

                    this.listBigSheet.push(frameInfo);
                }
            } catch (e) {
                console.warn('Sheet skipped:', element, e);
            }
        }));
    }

    async assetStartGame() {
        await this.AwaitLoadSheet();
 
        if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {} else {
            this.PC = true;
        }

    
    
    }


}


class playGame extends loadGame {
    constructor() {
        super();
        this.cacheMap = [];
    }


}


export default playGame;