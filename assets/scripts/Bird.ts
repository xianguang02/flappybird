import { _decorator, Component, Input, input, Node, RigidBody2D, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Bird')
export class Bird extends Component {

    private rgd2D:RigidBody2D = null;

    @property
    rotateSpeed: number = 30;


    onLoad() {
        input.on( Input. EventType.TOUCH_START, this.onTouchStart,this);
    }
    protected start(): void{
        this.rgd2D = this.getComponent(RigidBody2D);
    }

    onDestroy() {
        input.off(Input.EventType.TOUCH_START, this.onTouchStart,  this);
    }
    onTouchStart(){
        this.rgd2D.linearVelocity = new Vec2(0,9);
        //this.node. setRotationFromEuler(new Vec3(0,0,30));
        this.node.angle = 30;
    }
    protected update(dt: number): void {
        this.node.angle -= this.rotateSpeed*dt;
        if(this.node.angle<-60){
            this.node.angle = -60;
        }
    }
}


