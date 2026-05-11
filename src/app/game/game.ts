import Shader from "./shader/shader";
import ShaderProgram from "./shader/shader-program";
import {source as vertexShaderSource} from "./resources/shader/vertex-shader";
import {source as fragmentShaderSource} from "./resources/shader/fragment-shader";


export default class Game {
    gl: WebGL2RenderingContext;

    constructor(gl: WebGL2RenderingContext) {
        this.gl = gl;

        this.WebGLInit();
        this.loadShaders();
        console.log("Shaders loaded");
    }

    WebGLInit() {
        this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);

        this.gl.enable(this.gl.DEPTH_TEST);

        this.gl.clearColor(0.0, 0.0, 0.0, 1.0);
        this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    }

    loadShaders() {
        const vertexShader = this.loadShader(vertexShaderSource, this.gl.VERTEX_SHADER);
        const fragmentShader = this.loadShader(fragmentShaderSource, this.gl.FRAGMENT_SHADER);

        const shaders = [vertexShader, fragmentShader];
        const shaderProgram = new ShaderProgram(shaders);
        shaderProgram.compile(this.gl);

        return shaderProgram;
    }
    loadShader(source: string, shaderType: GLenum) {
        const shader = new Shader(source, shaderType);
        shader.compile(this.gl);

        return shader;
    }
}
