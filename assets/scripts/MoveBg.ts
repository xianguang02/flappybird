import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('MoveBg')
export class MoveBg extends Component {

    @property(Node)
    target1ToMove:Node = null;
    @property(Node)
    target2ToMove:Node = null;

    @property
    moveSpeed : number = 100;

    


    start() {

    }

    update(deltaTime: number) {
        const moveDistance = this.moveSpeed*deltaTime;
        
        let p1 = this.target1ToMove.getPosition();
        this.target1ToMove.setPosition(p1.x-moveDistance,p1.y);
        let p2 = this.target2ToMove.getPosition();
        this.target2ToMove.setPosition(p2.x-moveDistance,p2.y);

        if(p1.x <-720){  //判断1号背景超出屏幕
           p2 = this.target2ToMove.getPosition();
           this.target1ToMove.setPosition(p2.x+720,p2.y);
        }
        if(p2.x <-720){  //判断2号背景超出屏幕
           p1 = this.target1ToMove.getPosition();
           this.target2ToMove.setPosition(p1.x+720,p1.y);
        }
    }

}
