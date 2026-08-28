const canvas = document.getElementById('meuCanvas');
const gl = canvas.getContext('webgl');

// ETAPA 1: Shaders 
const codigoVertexShader = `
    attribute vec2 coordenadas;
    void main() {
        gl_Position = vec4(coordenadas, 0.0, 1.0);
    }
`;

const codigoFragmentShader = `
    precision mediump float;
    uniform vec4 corDoObjeto; 
    
    void main() {
        gl_FragColor = corDoObjeto; 
    }
`;

// Compilação dos Shaders 
const vertexShader = gl.createShader(gl.VERTEX_SHADER);
gl.shaderSource(vertexShader, codigoVertexShader);
gl.compileShader(vertexShader);

const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
gl.shaderSource(fragmentShader, codigoFragmentShader);
gl.compileShader(fragmentShader);

const shaderProgram = gl.createProgram();
gl.attachShader(shaderProgram, vertexShader);
gl.attachShader(shaderProgram, fragmentShader);
gl.linkProgram(shaderProgram);
gl.useProgram(shaderProgram);

// Pega a localização das variáveis lá na GPU
const posicaoAtributo = gl.getAttribLocation(shaderProgram, "coordenadas");
const corUniform = gl.getUniformLocation(shaderProgram, "corDoObjeto");
gl.enableVertexAttribArray(posicaoAtributo);





// ETAPA 2: Preparar os dados=================================================================
//trangulo-------------------------------------------
const verticesTriangulo = new Float32Array([
    0.45, -0.5, // Topo
    0.7, -0.4, // Canto 
    0.5, -0.6  // baixo
]);
const bufferTriangulo = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, bufferTriangulo);
gl.bufferData(gl.ARRAY_BUFFER, verticesTriangulo, gl.STATIC_DRAW);

//---------------------------------------------------------
// ETAPA 3: Preparar os dados do Círculo 
let verticesCirculo = [];
let centroX = 0;
let centroY = 0.0;
let raio = 0.35;
let pedacosDaPizza = 40; // Quantidade de triângulos

// O primeiro ponto do círculo é o centro dele
verticesCirculo.push(centroX, centroY);

// Loop para criar os pontos ao redor da borda usando trigonometria
for (let i = 0; i <= pedacosDaPizza; i++) {
    let angulo = (i * 2 * Math.PI) / pedacosDaPizza;
    verticesCirculo.push(centroX + (Math.cos(angulo) * (raio))); // Ponto X
    verticesCirculo.push(centroY + Math.sin(angulo) * raio); // Ponto Y
}

const arrayCirculo = new Float32Array(verticesCirculo);
const bufferCirculo = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, bufferCirculo);
gl.bufferData(gl.ARRAY_BUFFER, arrayCirculo, gl.STATIC_DRAW);

//petala1---------------------------------------------
let verticesP1 = [];
let P1centroX = 0.5;
let P1centroY = 0.0;
let P1raio = 0.25;


// O primeiro ponto do círculo é o centro dele
verticesP1.push(P1centroX, P1centroY);

// Loop para criar os pontos ao redor da borda usando trigonometria
for (let i = 0; i <= pedacosDaPizza; i++) {
    let angulo = (i * 2 * Math.PI) / pedacosDaPizza;
    verticesP1.push(P1centroX + Math.cos(angulo) * (P1raio+0.2)); // Ponto X
    verticesP1.push(P1centroY + Math.sin(angulo) * P1raio); // Ponto Y
}

 

const arrayP1 = new Float32Array(verticesP1);
const bufferP1 = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, bufferP1);
gl.bufferData(gl.ARRAY_BUFFER, arrayP1, gl.STATIC_DRAW);


//----------------------------------------------------
//petala2---------------------------------------------

let verticesP2 = [];
let P2centroX = -0.5;
let P2centroY = 0.0;
let P2raio = 0.25;


// O primeiro ponto do círculo é o centro dele
verticesP2.push(P2centroX, P2centroY);

// Loop para criar os pontos ao redor da borda usando trigonometria
for (let i = 0; i <= pedacosDaPizza; i++) {
    let angulo = (i * 2 * Math.PI) / pedacosDaPizza;
    verticesP2.push(P2centroX + Math.cos(angulo) * (P2raio+0.2)); // Ponto X
    verticesP2.push(P2centroY + Math.sin(angulo) * P2raio); // Ponto Y
}

 

const arrayP2 = new Float32Array(verticesP2);
const bufferP2 = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, bufferP2);
gl.bufferData(gl.ARRAY_BUFFER, arrayP2, gl.STATIC_DRAW);


//----------------------------------------------------
//P3

let verticesP3 = [];
let P3centroX = 0.0;
let P3centroY = 0.5;
let P3raio = 0.25;


// O primeiro ponto do círculo é o centro dele
verticesP3.push(P3centroX, P3centroY);



// Loop para criar os pontos ao redor da borda usando trigonometria
for (let i = 0; i <= pedacosDaPizza; i++) {
    let angulo = (i * 2 * Math.PI) / pedacosDaPizza;
    verticesP3.push(P3centroX + Math.cos(angulo) * (P3raio)); // Ponto X
    verticesP3.push(P3centroY + Math.sin(angulo) * (P3raio+0.2)); // Ponto Y
}

 

const arrayP3 = new Float32Array(verticesP3);
const bufferP3 = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, bufferP3);
gl.bufferData(gl.ARRAY_BUFFER, arrayP3, gl.STATIC_DRAW);
//----------------------------------------------------
//P4

let verticesP4 = [];
let P4centroX = 0.0;
let P4centroY = -0.5;
let P4raio = 0.25;


// O primeiro ponto do círculo é o centro dele
verticesP4.push(P4centroX, P4centroY);


// Loop para criar os pontos ao redor da borda usando trigonometria
for (let i = 0; i <= pedacosDaPizza; i++) {
    let angulo = (i * 2 * Math.PI) / pedacosDaPizza;
    verticesP4.push(P4centroX + Math.cos(angulo) * (P4raio)); // Ponto X
    verticesP4.push(P4centroY + Math.sin(angulo) * (P4raio+0.2)); // Ponto Y
}

const arrayP4 = new Float32Array(verticesP4);
const bufferP4 = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, bufferP4);
gl.bufferData(gl.ARRAY_BUFFER, arrayP4, gl.STATIC_DRAW);



// --- Caule  (Retângulo) -----------------------------------
const verticesCaule = new Float32Array([
    0.01, 0.0, // Topo esquerdo (escondido atrás da flor)
    0.8, -1.0, // Base esquerda (fundo da tela)
     0.04, 0.0, // Topo direito 
     0.9, -1.0  // Base direita
]);

const bufferCaule = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, bufferCaule);
gl.bufferData(gl.ARRAY_BUFFER, verticesCaule, gl.STATIC_DRAW);
// -----------------------------------------------------------------
// ETAPA 4: Desenhar fundo ==============================================================
gl.clearColor(0.1, 0.3, 0.9, 1.0); 
gl.clear(gl.COLOR_BUFFER_BIT);





// --- Desenhando o Caule --------------------------------------
gl.bindBuffer(gl.ARRAY_BUFFER, bufferCaule);
gl.vertexAttribPointer(posicaoAtributo, 2, gl.FLOAT, false, 0, 0);
// Define a cor verde para o caule 
gl.uniform4f(corUniform, 0.2, 0.7, 0.2, 1.0); 
// Aqui usamos TRIANGLE_STRIP em vez de TRIANGLES para ligar os 4 pontos
gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);




// --- Desenhando o Triângulo -----------------------------------------
gl.bindBuffer(gl.ARRAY_BUFFER, bufferTriangulo);
gl.vertexAttribPointer(posicaoAtributo, 2, gl.FLOAT, false, 0, 0);
// Define a cor do triângulo (Vermelho)
gl.uniform4f(corUniform, 0.2, 0.7, 0.2, 1.0); 
gl.drawArrays(gl.TRIANGLES, 0, 3);




// --- Desenhando p1 --------------------------------------------
gl.bindBuffer(gl.ARRAY_BUFFER, bufferP1);
gl.vertexAttribPointer(posicaoAtributo, 2, gl.FLOAT, false, 0, 0);
// Define a cor do círculo (rosa)
gl.uniform4f(corUniform, 1.0, 0.5, 0.7, 1.0); 
// O TRIANGLE_FAN liga os pontos da borda ao ponto central que criamos primeiro
gl.drawArrays(gl.TRIANGLE_FAN, 0, pedacosDaPizza + 2);

// --- Desenhando p2 -------------------------------------------------
gl.bindBuffer(gl.ARRAY_BUFFER, bufferP2);
gl.vertexAttribPointer(posicaoAtributo, 2, gl.FLOAT, false, 0, 0);
// Define a cor do círculo (rosa)
gl.uniform4f(corUniform, 1.0, 0.5, 0.7, 1.0); 
// O TRIANGLE_FAN liga os pontos da borda ao ponto central que criamos primeiro
gl.drawArrays(gl.TRIANGLE_FAN, 0, pedacosDaPizza + 2);

// --- Desenhando p3 ----------------------------------------------------------
gl.bindBuffer(gl.ARRAY_BUFFER, bufferP3);
gl.vertexAttribPointer(posicaoAtributo, 2, gl.FLOAT, false, 0, 0);
// Define a cor do círculo (rosa)
gl.uniform4f(corUniform, 1.0, 0.5, 0.7, 1.0); 
// O TRIANGLE_FAN liga os pontos da borda ao ponto central que criamos primeiro
gl.drawArrays(gl.TRIANGLE_FAN, 0, pedacosDaPizza + 2);

// --- Desenhando p4 ----------------------------------------------------------
gl.bindBuffer(gl.ARRAY_BUFFER, bufferP4);
gl.vertexAttribPointer(posicaoAtributo, 2, gl.FLOAT, false, 0, 0);
// Define a cor do círculo (rosa)
gl.uniform4f(corUniform, 1.0, 0.5, 0.7, 1.0); 
// O TRIANGLE_FAN liga os pontos da borda ao ponto central que criamos primeiro
gl.drawArrays(gl.TRIANGLE_FAN, 0, pedacosDaPizza + 2);



// --- Desenhando o Círculo ----------------------------------------------------
gl.bindBuffer(gl.ARRAY_BUFFER, bufferCirculo);
gl.vertexAttribPointer(posicaoAtributo, 2, gl.FLOAT, false, 0, 0);
// Define a cor do círculo (Azul)
gl.uniform4f(corUniform, 1.0, 1.0, 0.1, 1.0); 
// O TRIANGLE_FAN liga os pontos da borda ao ponto central que criamos primeiro
gl.drawArrays(gl.TRIANGLE_FAN, 0, pedacosDaPizza + 2);

