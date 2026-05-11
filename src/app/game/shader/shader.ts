export default class Shader {
    private source: string;
    public shader: WebGLShader | null;
    public shaderType: GLenum;

    constructor(source: string, shaderType: GLenum) {
        this.source = source;
        this.shader = null;
        this.shaderType = shaderType;
    }
    compile(gl: WebGL2RenderingContext) {
        this.shader = gl.createShader(this.shaderType);
        if (!this.shader) throw new Error("Shader not initializated");

        gl.shaderSource(this.shader, this.source);
        gl.compileShader(this.shader);

        this.checkCompileErrors(gl);
    }
    checkCompileErrors(gl: WebGL2RenderingContext) {
        if (!this.shader) throw new Error("Shader not initializated");
        if (!gl.getShaderParameter(this.shader, gl.COMPILE_STATUS)) {
            throw new Error("Failed to compile shader: " + gl.getShaderInfoLog(this.shader));
        }
        return null;
    }
}
