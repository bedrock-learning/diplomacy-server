import assert from 'node:assert/strict';
import test from 'node:test';
import {createServer} from 'vite';
import {HotKey} from './src/gui/components/hot_key.js';

test('the development server compiles the JSX entry, map previews, and game view imports', async () => {
    const server = await createServer({
        optimizeDeps: {noDiscovery: true, include: []},
        server: {middlewareMode: true, ws: false, watch: null}
    });
    try {
        const entry = await server.transformRequest('/src/index.js');
        assert.match(entry.code, /React\.createElement\(Page/);

        const mapPicker = await server.transformRequest('/src/gui/wizards/gameCreation/panelChooseMap.js');
        for (const name of ['ancmed', 'modern', 'pure', 'standard']) {
            assert.ok(mapPicker.code.includes(`/diplomacy/maps/svg/${name}.svg?import&url`), name);
        }

        const game = await server.transformRequest('/src/gui/pages/content_game.jsx');
        assert.match(game.code, /import\s*\{\s*Helmet\s*\}\s*from ["'][^"']*react-helmet\//);
    } finally {
        await server.close();
    }
});

test('a mounted hotkey handles its key case-insensitively and stops listening when unmounted', (t) => {
    const document = new EventTarget();
    globalThis.document = document;
    t.after(() => { delete globalThis.document });

    const onPress = t.mock.fn();
    const hotkey = new HotKey({keyName: 'm', onPress});
    const keyDown = (key) => document.dispatchEvent(Object.assign(new Event('keydown'), {key}));
    hotkey.componentDidMount();
    keyDown('v');
    assert.equal(onPress.mock.callCount(), 0);
    keyDown('M');
    assert.equal(onPress.mock.callCount(), 1);
    hotkey.componentWillUnmount();
    keyDown('m');

    assert.equal(onPress.mock.callCount(), 1);
});
