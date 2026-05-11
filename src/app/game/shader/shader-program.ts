import Shader from "./shader";

export default class ShaderProgram {
    shaders: Shader[];
    program: WebGLProgram | undefined;
    constructor(shaders: Shader[]) {
        this.shaders = shaders;
    }

    compile(gl: WebGL2RenderingContext) {
        this.program = gl.createProgram();
        if (!this.program) throw new Error("Failed to create shader program");

        for (const shader of this.shaders) {
            if (!shader.shader) throw new Error("Shader must be compiled before linking");
            gl.attachShader(this.program, shader.shader);
        }

        gl.linkProgram(this.program);

        if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) {
            alert("Unable to initialize the shader program.");
        }
        gl.useProgram(this.program);
    }

    link(gl: WebGL2RenderingContext) {
        if (!this.program) throw new Error("Shader program must be compiled");
        gl.linkProgram(this.program);
    }
}
