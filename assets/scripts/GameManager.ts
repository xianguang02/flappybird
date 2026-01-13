import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('GameManager')
export class GameManager extends Component {

    private static _inst:GameManager = null;
    public static inst(){
        return this._inst;
    }

    @property
    moveSpeed : number =100;
    @property
    pipemoveSpeed : number =100;


    onLoad(){
        GameManager._inst=this;
    }


    update(deltaTime: number) {
        
    }
}


