const Board = {
    new: function() {
        const self = Object.create(this);
        self._element = document.getElementById("_pgBoard");
        self._setColor(self, "#ffffff");
        self._addLoadingCircle(self);
        return self;
    },

    getElement: function(self) {
        return self._element;
    },

    _setColor: function(self, color) {
        self._element.style.backgroundColor = color;
    },

    _addLoadingCircle: function(self) {
        const img = document.createElement("img");
        img.src = "l_circle.svg";
        img.style.width = "40px";
        img.style.height = "40px";
        img.style.position = "absolute";
        img.style.bottom = "16px";
        img.style.right = "16px";
        img.style.animation = "spin 1s linear infinite";
        self._element.appendChild(img);
    }
};

const Game = {
    new: function() {
        const self = Object.create(this);
        self._board = Board.new();
        return self;
    },

    getBoard: function(self) {
        return self._board;
    }
};

const game = Game.new();