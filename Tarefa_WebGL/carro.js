const canvas_square1 = document.getElementById("glCanvas4");
const gl_square1 = canvas_square1.getContext("webgl2");

if (!gl_square1) {
    throw new Error("WebGL 2 não é suportado.");
}


// --------------------------------------------------
// 1. VERTICES
// --------------------------------------------------
//retangulo
const vertices_square1 = new Float32Array([
        -0.5,  0.2,
         0.5,  0.2,
         0.5, -0.2,
        -0.5, -0.2,
         0.5, -0.2,
        -0.5,  0.2
    ]);
//triangulo1---------------
const vertices_tri1 = new Float32Array([
        -0.3,  0.2,  //esq
        -0.2,  0.4, //topo
        -0.2, 0.2  //dir
      
    ]);
//tri 2
const vertices_tri2 = new Float32Array([
        0.2,  0.2,  //esq
        0.2,  0.4, //topo
        0.3, 0.2  //dir
      
    ]);

//retangulo 2
const vertices_square2 = new Float32Array([
        -0.2,  0.4,
         0.2,  0.4,
         0.2,  0.2,
        -0.2,  0.2,
         0.2,  0.2,
        -0.2,  0.4
    ]);
// --------------------------------------------------
// COLORS
// --------------------------------------------------

function squareColors_square1(){
    let color = [1.0, 0.0, 0.0];
    let colorValues = [];
    for(let i=0;i<6;i++){
        colorValues.push(color[0], color[1], color[2]); // Push individual RGB values
    }
    return new Float32Array(colorValues);
}

const colors_square1 = squareColors_square1();


//roda1--------------------------
let vertices_circulo = [];
let cores_circulo = [];
let centroCX = -0.3;
let centroCY =  -0.2;
let raioC = 0.15;
let fatias = 40;

//cinza (espero)
let corR = 0.1, corG = 0.1, corB = 0.1;

//centro
vertices_circulo.push(centroCX, centroCY);
cores_circulo.push(corR, corG, corB);


//loop
for (let i = 0; i <= fatias; i++) {
    let angulo = (i * 2 * Math.PI) / fatias;
    vertices_circulo.push(centroCX + Math.cos(angulo) * raioC);
    vertices_circulo.push(centroCY + Math.sin(angulo) * raioC);
    
    
    cores_circulo.push(corR, corG, corB);
}
//roda2------------------------------
let vertices_circulo2 = [];
let centroC2X = 0.3;
let centroC2Y = -0.2;

//centro
vertices_circulo2.push(centroC2X, centroC2Y);
cores_circulo.push(corR, corG, corB);

for (let i = 0; i <= fatias; i++) {
    let angulo = (i * 2 * Math.PI) / fatias;
    vertices_circulo2.push(centroC2X + Math.cos(angulo) * raioC);
    vertices_circulo2.push(centroC2Y + Math.sin(angulo) * raioC);
    
    
    cores_circulo.push(corR, corG, corB);
}

//

//retangulo
const vertices_vidro = new Float32Array([
 
        -0.25, 0.2, //esq
        -0.15, 0.37, //topo
        -0.15, 0.2, //dir

        -0.15, 0.2,
        -0.15, 0.37,
        -0.05,  0.37,

        -0.15, 0.2,//esq
        -0.05,  0.37,//topo
        -0.05, 0.2,


         0.05,  0.20,
         0.05,  0.37,
         0.15,  0.37,


         0.05,  0.20,
         0.15,  0.37,
         0.15,  0.20,


         0.15,  0.20,
         0.15,  0.37,
         0.25,  0.20

    ]);


function vidroColors(){

    let colorValues = [];
    
    for(let i=0; i<18; i++){
        colorValues.push(0.5, 0.8, 1.0); //azul claro
    }
    return new Float32Array(colorValues);
}

const colors_vidro = vidroColors();
// --------------------------------------------------
// 2. BUFFERS
// --------------------------------------------------
//ret1
const verticesBuffer_square1 = gl_square1.createBuffer();

gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, verticesBuffer_square1);

gl_square1.bufferData(
    gl_square1.ARRAY_BUFFER,
    vertices_square1,
    gl_square1.STATIC_DRAW
);

const colorsBuffer_square1 = gl_square1.createBuffer();

gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, colorsBuffer_square1);

gl_square1.bufferData(
    gl_square1.ARRAY_BUFFER,
    colors_square1,
    gl_square1.STATIC_DRAW
);
//ret 2----------------------------------------------
const verticesBuffer_square2 = gl_square1.createBuffer();

gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, verticesBuffer_square2);

gl_square1.bufferData(
    gl_square1.ARRAY_BUFFER,
    vertices_square2,
    gl_square1.STATIC_DRAW
);

//tri 1-----------------------------------------------------------


const verticesBuffer_tri1 = gl_square1.createBuffer();
gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, verticesBuffer_tri1);
gl_square1.bufferData(
    gl_square1.ARRAY_BUFFER,
    vertices_tri1,
    gl_square1.STATIC_DRAW
);

//tri 2---------------------
const verticesBuffer_tri2 = gl_square1.createBuffer();
gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, verticesBuffer_tri2);
gl_square1.bufferData(
    gl_square1.ARRAY_BUFFER,
    vertices_tri2,
    gl_square1.STATIC_DRAW
);

//roda 1-----------------------
const bufferVertices_circulo = gl_square1.createBuffer();
gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, bufferVertices_circulo);
gl_square1.bufferData(
    gl_square1.ARRAY_BUFFER,
    new Float32Array(vertices_circulo),
    gl_square1.STATIC_DRAW
);


const bufferCores_circulo = gl_square1.createBuffer();
gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, bufferCores_circulo);
gl_square1.bufferData(
    gl_square1.ARRAY_BUFFER,
    new Float32Array(cores_circulo),
    gl_square1.STATIC_DRAW
);

//roda 2 -----------------------

const bufferVertices_circulo2 = gl_square1.createBuffer();
gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, bufferVertices_circulo2);
gl_square1.bufferData(
    gl_square1.ARRAY_BUFFER,
    new Float32Array(vertices_circulo2),
    gl_square1.STATIC_DRAW
);

//vidro

const verticesBuffer_vidro = gl_square1.createBuffer();

gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, verticesBuffer_vidro);

gl_square1.bufferData(
    gl_square1.ARRAY_BUFFER,
    vertices_vidro,
    gl_square1.STATIC_DRAW
);

const colorsBuffer_vidro = gl_square1.createBuffer();

gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, colorsBuffer_vidro);

gl_square1.bufferData(
    gl_square1.ARRAY_BUFFER,
    colors_vidro,
    gl_square1.STATIC_DRAW
);
// --------------------------------------------------
// 3. VERTEX SHADER
// --------------------------------------------------

const vertexShaderSource_square1 = `#version 300 es

in vec2 aPosition;
in vec3 aColors;

out vec3 vColors;

void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
    vColors = aColors;
}

`;


// --------------------------------------------------
// 4. FRAGMENT SHADER
// --------------------------------------------------

const fragmentShaderSource_square1 = `#version 300 es

precision mediump float;

in vec3 vColors;

out vec4 outColor;

void main() {
    outColor = vec4(vColors, 1.0);
}

`;


// --------------------------------------------------
// 5. COMPILAR SHADERS
// --------------------------------------------------

function createShader(gl, type, source) {

    const shader = gl.createShader(type);

    gl.shaderSource(shader, source);

    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {

        const error = gl.getShaderInfoLog(shader);

        gl.deleteShader(shader);

        throw new Error(error);
    }

    return shader;
}


const vertexShader_square1 = createShader(
    gl_square1,
    gl_square1.VERTEX_SHADER,
    vertexShaderSource_square1
);

const fragmentShader_square1 = createShader(
    gl_square1,
    gl_square1.FRAGMENT_SHADER,
    fragmentShaderSource_square1
);


// --------------------------------------------------
// 6. CRIAR PROGRAMA
// --------------------------------------------------

const program_square1 = gl_square1.createProgram();

gl_square1.attachShader(program_square1, vertexShader_square1);
gl_square1.attachShader(program_square1, fragmentShader_square1);

gl_square1.linkProgram(program_square1);

if (!gl_square1.getProgramParameter(program_square1, gl_square1.LINK_STATUS)) {

    throw new Error(
        gl_square1.getProgramInfoLog(program_square1)
    );
}


// --------------------------------------------------
// 7. LOCAL DOS ATRIBUTOS
// --------------------------------------------------

const positionLocation_square1 =
    gl_square1.getAttribLocation(
        program_square1,
        "aPosition"
    );

const colorsLocation_square1 =
    gl_square1.getAttribLocation(
        program_square1,
        "aColors"
    );

// --------------------------------------------------
// 8. CONFIGURAR ATRIBUTOS
// --------------------------------------------------

gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, verticesBuffer_square1);

gl_square1.enableVertexAttribArray(positionLocation_square1);

gl_square1.vertexAttribPointer(
    positionLocation_square1,
    2,
    gl_square1.FLOAT,
    false,
    0,
    0
);

gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, colorsBuffer_square1);

gl_square1.enableVertexAttribArray(colorsLocation_square1);

gl_square1.vertexAttribPointer(
    colorsLocation_square1,
    3,
    gl_square1.FLOAT,
    false,
    0,
    0
);

// --------------------------------------------------
// 9. LIMPAR TELA
// --------------------------------------------------

gl_square1.clearColor(0.1, 0.1, 0.9, 1.0);

gl_square1.clear(gl_square1.COLOR_BUFFER_BIT);

// --------------------------------------------------
// 10. DESENHAR
// --------------------------------------------------

gl_square1.useProgram(program_square1);

/*
gl_square1.drawArrays(
    gl_square1.TRIANGLES,
    0, 
    vertices_square1.length / 2
);
*/
gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, verticesBuffer_square1);
gl_square1.vertexAttribPointer(positionLocation_square1, 2, gl_square1.FLOAT, false, 0, 0);

gl_square1.drawArrays(gl_square1.TRIANGLES, 0, vertices_square1.length / 2);

gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, verticesBuffer_tri1);
gl_square1.vertexAttribPointer(positionLocation_square1, 2, gl_square1.FLOAT, false, 0, 0);

gl_square1.drawArrays(gl_square1.TRIANGLES, 0, vertices_tri1.length / 2);

// Tri 2 ---------------
gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, verticesBuffer_tri2);
gl_square1.vertexAttribPointer(positionLocation_square1, 2, gl_square1.FLOAT, false, 0, 0);
gl_square1.drawArrays(gl_square1.TRIANGLES, 0, vertices_tri2.length / 2);

//ret 2 ----------
gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, verticesBuffer_square2);
gl_square1.vertexAttribPointer(positionLocation_square1, 2, gl_square1.FLOAT, false, 0, 0);
gl_square1.drawArrays(gl_square1.TRIANGLES, 0, vertices_square2.length / 2);

//roda1 ---------------
gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, bufferVertices_circulo);
gl_square1.vertexAttribPointer(positionLocation_square1, 2, gl_square1.FLOAT, false, 0, 0);

gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, bufferCores_circulo);
gl_square1.vertexAttribPointer(colorsLocation_square1, 3, gl_square1.FLOAT, false, 0, 0);

gl_square1.drawArrays(gl_square1.TRIANGLE_FAN, 0, fatias + 2);

//roda 2------------

gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, bufferVertices_circulo2);
gl_square1.vertexAttribPointer(positionLocation_square1, 2, gl_square1.FLOAT, false, 0, 0);

gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, bufferCores_circulo);
gl_square1.vertexAttribPointer(colorsLocation_square1, 3, gl_square1.FLOAT, false, 0, 0);

gl_square1.drawArrays(gl_square1.TRIANGLE_FAN, 0, fatias + 2);

//vidro---------
gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, verticesBuffer_vidro);
gl_square1.vertexAttribPointer(positionLocation_square1, 2, gl_square1.FLOAT, false, 0, 0);

gl_square1.bindBuffer(gl_square1.ARRAY_BUFFER, colorsBuffer_vidro);
gl_square1.vertexAttribPointer(colorsLocation_square1, 3, gl_square1.FLOAT, false, 0, 0);

gl_square1.drawArrays(gl_square1.TRIANGLES, 0, vertices_vidro.length / 2);