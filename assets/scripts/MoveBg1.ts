import { _decorator, Component, Node, Vec3 } from 'cc';
import { GameManager } from './GameManager';
const { ccclass, property } = _decorator;

@ccclass('MoveBg1')
export class MoveBg1 extends Component {

      @property(Node)
    target1ToMove: Node = null;
    
    @property(Node)
    target2ToMove: Node = null;

    // @property
    // moveSpeed: number = 100;

    @property
    resetXPosition: number = 720; // 背景宽度，超过这个值就重置位置
    
    @property
    spacing: number = 720; // 两个背景之间的间距

    private _tempPos: Vec3 = new Vec3();

    private moveSpeed: number = 100;

    start() {
        this.moveSpeed = GameManager.inst().moveSpeed
        
        // 初始化确保第二个背景在第一个背景的右侧
        if (this.target1ToMove && this.target2ToMove) {
            let pos1 = this.target1ToMove.getPosition();
            let pos2 = this.target2ToMove.getPosition();
            
            // 设置第二个背景在第一个背景的右侧
            this.target2ToMove.setPosition(pos1.x + this.spacing, pos1.y, pos1.z);
        }

    }

    update(deltaTime: number) {
        if (!this.target1ToMove || !this.target2ToMove) return;

        const moveDistance = this.moveSpeed * deltaTime;
        
        // 使用临时变量减少对象创建
        this.moveNode(this.target1ToMove, -moveDistance);
        this.moveNode(this.target2ToMove, -moveDistance);
        
        // 检查是否需要重置位置
        this.checkAndResetPosition();
        
    }

     private moveNode(node: Node, distance: number): void {
        node.getPosition(this._tempPos);
        this._tempPos.x += distance;
        node.setPosition(this._tempPos);
    }
    
    private checkAndResetPosition(): void {
        // 获取两个背景的位置
        let pos1 = this.target1ToMove.getPosition();
        let pos2 = this.target2ToMove.getPosition();
        
        // 检查第一个背景是否超出屏幕
        if (pos1.x <= -this.resetXPosition) {
            // 将第一个背景移动到第二个背景的右侧
            this.target1ToMove.setPosition(pos2.x + this.spacing, pos2.y, pos2.z);
        }
        
        // 检查第二个背景是否超出屏幕
        if (pos2.x <= -this.resetXPosition) {
            // 将第二个背景移动到第一个背景的右侧
            this.target2ToMove.setPosition(pos1.x + this.spacing, pos1.y, pos1.z);
        }
}
}

