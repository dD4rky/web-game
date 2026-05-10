export default class Game {
    gl: WebGL2RenderingContext;

    constructor(gl : WebGL2RenderingContext) {
        this.gl = gl;

        this.WebGLInit();
    }

    WebGLInit() {
        this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);

        this.gl.enable(this.gl.DEPTH_TEST);

        this.gl.clearColor(0.0, 0.0, 0.0, 1.0);
        this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    }
}