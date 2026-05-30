/*
   Created with ExtForge
   https://jwklong.github.io/extforge
*/
(async function(Scratch) {
    const variables = {};


    if (!Scratch.extensions.unsandboxed) {
        alert("This extension needs to be unsandboxed to run!")
        return
    }

    const ExtForge = {
        Broadcasts: new function() {
            this.raw_ = {};
            this.register = (name, blocks) => {
                this.raw_[name] = blocks;
            };
            this.execute = async (name) => {
                if (this.raw_[name]) {
                    await this.raw_[name]();
                };
            };
        },

        Variables: new function() {
            this.raw_ = {};
            this.set = (name, value) => {
                this.raw_[name] = value;
            };
            this.get = (name) => {
                return this.raw_[name] ?? null;
            }
        },

        Vector: class {
            constructor(x, y) {
                this.x = x;
                this.y = y;
            }

            static from(v) {
                if (v instanceof ExtForge.Vector) return v
                if (v instanceof Array) return new ExtForge.Vector(Number(v[0]), Number(v[1]))
                if (v instanceof Object) return new ExtForge.Vector(Number(v.x), Number(v.y))
                return new ExtForge.Vector()
            }

            add(v) {
                return new Vector(this.x + v.x, this.y + v.y);
            }

            set(x, y) {
                return new Vector(x ?? this.x, y ?? this.y)
            }
        },

        Utils: {
            setList: (list, index, value) => {
                [...list][index] = value;
                return list;
            },
            lists_foreach: {
                index: [0],
                value: [null],
                depth: 0
            },
            countString: (x, y) => {
                return y.length == 0 ? 0 : x.split(y).length - 1
            }
        }
    }

    class Extension {
        getInfo() {
            return {
                "id": "fildashopID",
                "name": "Fildas Shop Utilites",
                "color1": "#0fbd8c",
                "blocks": [{
                    "opcode": "block_dfa649c1bfcf25e7",
                    "text": "is ID [0f178518c303ba7b] bought?",
                    "blockType": "Boolean",
                    "arguments": {
                        "0f178518c303ba7b": {
                            "type": "number",
                            "defaultValue": 0
                        }
                    }
                }, {
                    "opcode": "block_26db73547a4ae6d1",
                    "text": "NUMBER TO BOOLEAN: [a219961c03a8d9dc]",
                    "blockType": "Boolean",
                    "arguments": {
                        "a219961c03a8d9dc": {
                            "type": "number",
                            "defaultValue": 1
                        }
                    }
                }]
            }
        }
        async block_dfa649c1bfcf25e7(args) {
            return (await extension["block_26db73547a4ae6d1"]({
                "a219961c03a8d9dc": Number((ExtForge.Variables.get("IDbought")[args["0f178518c303ba7b"] - 1]))
            }))
        }
        async block_26db73547a4ae6d1(args) {
            if ((args["a219961c03a8d9dc"] == ("1"))) {
                return (true)
            } else {
                return (false)
            };
        }
    }

    let extension = new Extension();
    // code compiled from extforge and the beginning of the id bought thingies
    (async () => {
        ExtForge.Variables.set("IDbought", [String("0"), String("0"), String("0"), String("0"), String("0"), String("0"), String("0"), String("0"), String("0"), String("0")])
    })();
    // end of the id bought thingies
    Scratch.extensions.register(extension);
})(Scratch);
