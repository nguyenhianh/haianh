import getAssetPixi from "./loadAsset.js";
import { spriteComBo, base_combo } from "../../../dev/source/config/source/combo.js";
import npc from "../../../dev/source/config/source/npc.js";
import skill from "../../../dev/source/config/source/srcskill.js";
import mob from "../../../dev/source/config/source/quai.js";
import quan from "../../../dev/source/config/source/quan.js";
import dau from "../../../dev/source/config/source/dau.js";
import ao from "../../../dev/source/config/source/ao.js";
import caitrang from "../../../dev/source/config/source/caitrang.js";
import {
    assetCayCoi,
    assetDat,
    assetKhac,
    assetNhaCua,
    assetTrangTri,
    assetEff,
} from "../../../dev/source/config/source/asset.js";

export default class loadPackageView extends getAssetPixi {
    constructor() {
        super();
    }

    packageCombo = (txt, time) => {
        let timeLoad = Date.now();
        txt.text = 'Đang tải gói cơ bản...';
        txt.x = this.gameWidth / 2 - txt.width / 2;

        this.spriteComBo = spriteComBo;
        this.base_combo = base_combo;
        this.skill = skill;
        this.images = this.images.concat(npc, mob, quan, dau, ao, caitrang);

        const mapGroups = [
            ['map/caycoi', assetCayCoi],
            ['map/eff', assetEff],
            ['map/khac', assetKhac],
            ['map/dat', assetDat],
            ['map/nhacua', assetNhaCua],
            ['map/trangtri', assetTrangTri],
        ];
        for(const [name, list] of mapGroups) {
            for(const element of list) {
                this.assets.push({ name: element, url: './assets/' + name + '/' + element + '.png' });
            }
        }

        console.log('loading package (local) time: ' + (Date.now() - timeLoad) + 'ms');
        this.CreateFontLogin();
        clearInterval(time);
    }
}