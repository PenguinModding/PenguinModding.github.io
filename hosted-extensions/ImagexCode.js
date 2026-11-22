
(function (Scratch) {
    'use strict';

    if (!Scratch.extensions.unsandboxed) {
        throw new Error('Image Data requires unsandboxed mode.');
    }

    const TYPE_ID = 'imageDataValue';
    const runtime = Scratch.vm.runtime;

    class ImageData {
        constructor(data) {
            this.data = data;
            this.customId = TYPE_ID;
        }

        toString() {
            return '[Image]';
        }

        render() {
            const image = document.createElement('img');

            image.src = this.data;
            image.alt = 'Image';
            image.style.maxWidth = '120px';
            image.style.maxHeight = '80px';
            image.style.objectFit = 'contain';
            image.style.display = 'block';

            return image;
        }

        toReporterContent() {
            return this.render();
        }

        toMonitorContent() {
            return this.render();
        }

        toListItem() {
            return this.render();
        }

        toListEditor() {
            return this.data;
        }

        fromListEditor(value) {
            if (typeof value === 'string' && /^data:image\//i.test(value)) {
                this.data = value;
            }

            return this;
        }
    }

    runtime.registerSerializer(
        TYPE_ID,
        value => value instanceof ImageData
            ? { data: value.data }
            : null,
        data => data && typeof data.data === 'string'
            ? new ImageData(data.data)
            : null
    );

    class ImageDataExtension {
        getInfo() {
            return {
                id: 'imagedata',
                name: 'Image Data',
                color1: '#3584C8',
                color2: '#286BA6',
                color3: '#205687',
                blocks: [
                    {
                        opcode: 'createImage',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'image from data URL [DATA]',
                        allowDropAnywhere: true,
                        arguments: {
                            DATA: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: 'data:image/png;base64,'
                            }
                        }
                    }
                ]
            };
        }

        createImage(args) {
            const data = String(args.DATA || '').trim();

            if (!/^data:image\/[a-zA-Z0-9.+-]+(?:;[^,]*)?,/i.test(data)) {
                return '';
            }

            return new ImageData(data);
        }
    }

    Scratch.extensions.register(new ImageDataExtension());
})(Scratch);
