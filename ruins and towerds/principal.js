var juego = new Phaser.Game(800, 600, Phaser.CANVAS, 'bloque_juego');

var fondo, jugador, teclas;
var direccionActual = 'wait'; 


var anchoFrame = 100; 
var altoFrame = 120;  

var estadoPrincipal = {
    preload: function() {
        // Cargar el escenario
        juego.load.image('fondo', 'img/scene.jpg');
        
        // Cargar las animaciones con el tamaño de frame correcto
        juego.load.spritesheet('anim_arriba', 'img/anim_arriba.png', anchoFrame, altoFrame);
        juego.load.spritesheet('anim_abajo', 'img/anim_abajo.png', anchoFrame, altoFrame);
        juego.load.spritesheet('anim_izquierda', 'img/anim_izquierda.png', anchoFrame, altoFrame);
        juego.load.spritesheet('anim_derecha', 'img/anim_derecha.png', anchoFrame, altoFrame);
    },

    create: function() {
        juego.physics.startSystem(Phaser.Physics.ARCADE);

        // Fondo adaptado al tamaño de la pantalla
        fondo = juego.add.sprite(0, 0, 'fondo');
        fondo.width = juego.width;   
        fondo.height = juego.height; 

        // --- CONFIGURACIÓN DEL JUGADOR ---
        // Aparece en el centro de la pantalla
        jugador = juego.add.sprite(400, 300, 'anim_abajo'); 
        juego.physics.arcade.enable(jugador);
        
        // Evita que el jugador salga de los bordes del juego
        jugador.body.collideWorldBounds = true; 
        
        // Escala normal (puedes cambiarlo si se ve muy grande o pequeño)
        jugador.scale.setTo(1, 1); 

        // Configuración de teclado
        teclas = juego.input.keyboard.createCursorKeys();
    },

    update: function() {
        // Reiniciar velocidad cada frame
        jugador.body.velocity.x = 0;
        jugador.body.velocity.y = 0;

        // --- LÓGICA DE MOVIMIENTO ---
        if (teclas.right.isDown) {
            jugador.body.velocity.x = 150;
            if (direccionActual !== 'right') {
                jugador.loadTexture('anim_derecha'); 
                jugador.animations.add('caminar', [0, 1, 2, 3], 10, true); 
                jugador.animations.play('caminar');
                direccionActual = 'right';
            }
        } 
        else if (teclas.left.isDown) {
            jugador.body.velocity.x = -150;
            if (direccionActual !== 'left') {
                jugador.loadTexture('anim_izquierda');
                jugador.animations.add('caminar', [0, 1, 2, 3], 10, true);
                jugador.animations.play('caminar');
                direccionActual = 'left';
            }
        } 
        else if (teclas.up.isDown) {
            jugador.body.velocity.y = -150;
            if (direccionActual !== 'up') {
                jugador.loadTexture('anim_arriba');
                jugador.animations.add('caminar', [0, 1, 2, 3], 10, true);
                jugador.animations.play('caminar');
                direccionActual = 'up';
            }
        } 
        else if (teclas.down.isDown) {
            jugador.body.velocity.y = 150;
            if (direccionActual !== 'down') {
                jugador.loadTexture('anim_abajo');
                jugador.animations.add('caminar', [0, 1, 2, 3], 10, true);
                jugador.animations.play('caminar');
                direccionActual = 'down';
            }
        } 
        else {
            // Estado de espera: textura mirando abajo, frame 0, sin animación
            if (direccionActual !== 'wait') {
                jugador.loadTexture('anim_abajo');
                jugador.animations.stop();
                jugador.frame = 0; 
                direccionActual = 'wait';
            }
        }
    }
};

juego.state.add('principal', estadoPrincipal);
juego.state.start('principal');