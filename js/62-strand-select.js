var STRAND_SELECT = (function () {
    'use strict';
    var _0x1e70a3 = {
        'enabled': !![],
        'on': ![],
        'brush': 0x18,
        'minBrush': 0x6,
        'maxBrush': 0x50,
        'maxUndo': 0x64,
        'keys': new Set(),
        'history': [],
        'model': null
    };
    function _0x531aaf(_0x586f66, _0x50d194) {
        try {
            return typeof uiLang !== 'undefined' && uiLang === 'en' ? _0x50d194 : _0x586f66;
        } catch (_0x3542a2) {
            return _0x586f66;
        }
    }
    function _0x1554ef(_0x138999) {
        try {
            if (typeof showToast === 'function')
                showToast(_0x138999);
        } catch (_0xe5b2a5) {
        }
    }
    function _0x2ae3d8() {
        try {
            return currentScreen;
        } catch (_0x346782) {
            return '';
        }
    }
    function _0x4c3db0() {
        try {
            return model3D && model3D['initialized'] ? model3D : null;
        } catch (_0x2412b7) {
            return null;
        }
    }
    function _0x3e29cc(_0x2663e2) {
        var _0x50fcaa = _0x2663e2 && _0x2663e2['pts'] && _0x2663e2['pts'][0x0];
        if (!_0x50fcaa)
            return null;
        return 'r' + Math['round'](_0x50fcaa['x'] * 0x2710) + ',' + Math['round'](_0x50fcaa['y'] * 0x2710) + ',' + Math['round'](_0x50fcaa['z'] * 0x2710);
    }
    function _0x3c2092(_0x53e741) {
        return _0x53e741 && typeof _0x53e741['h'] === 'number' ? 'h' + _0x53e741['h'] : _0x3e29cc(_0x53e741);
    }
    function _0x5a0566(_0x5c9429) {
        var _0x1d736e = _0x3c2092(_0x5c9429);
        return !!(_0x1d736e && _0x1e70a3['keys']['has'](_0x1d736e));
    }
    function _0x142ee0() {
        var _0xe32458 = null;
        try {
            _0xe32458 = state['_hair3Dneutral'] || null;
        } catch (_0x408223) {
            _0xe32458 = null;
        }
        if (_0xe32458 !== _0x1e70a3['model']) {
            var _0x4f40c4 = _0x1e70a3['model'];
            _0x1e70a3['model'] = _0xe32458, _0x1e70a3['keys']['clear'](), _0x1e70a3['history']['length'] = 0x0, _0x4f40c4 && _0x1e70a3['groups'] && _0x1e70a3['groups']['length'] && (console['log']('[가닥\x20선택·조정]\x203D\x20머리가\x20새로\x20만들어져\x20선택\x20조정\x20묶음\x20' + _0x1e70a3['groups']['length'] + '개를\x20비움'), _0x1e70a3['groups']['length'] = 0x0), _0x5ca6df();
        }
    }
    function _0x32574a() {
        try {
            return computeAdjustedHair3DStrands() || [];
        } catch (_0x3cbb6c) {
            return [];
        }
    }
    function _0x408789(_0x455e28) {
        var _0x3ca0e8 = null;
        return _0x455e28['headGroup']['traverse'](function (_0x231dfb) {
            if (!_0x3ca0e8 && (_0x231dfb['isLineSegments'] || _0x231dfb['isLine']) && _0x231dfb['geometry'])
                _0x3ca0e8 = _0x231dfb;
        }), _0x3ca0e8 || _0x455e28['headGroup'];
    }
    function _0x34147b() {
        var _0x4ceb2e = _0x4c3db0();
        if (!_0x4ceb2e)
            return null;
        var _0x4f079c = _0x4ceb2e['camera'], _0x2a80b0 = _0x4ceb2e['renderer']['domElement']['getBoundingClientRect']();
        _0x4ceb2e['scene']['updateMatrixWorld'](!![]), _0x4f079c['updateMatrixWorld'](!![]);
        var _0x2a7e93 = new THREE['Matrix4']()['multiplyMatrices'](_0x4f079c['projectionMatrix'], _0x4f079c['matrixWorldInverse'])['multiply'](_0x408789(_0x4ceb2e)['matrixWorld'])['elements'], _0x2fc672 = _0x2600b2(_0x4ceb2e, _0x2a80b0), _0x11c030 = _0x408789(_0x4ceb2e), _0x5c3027 = new THREE['Matrix4']()['copy'](_0x11c030['matrixWorld'])['invert'] ? new THREE['Matrix4']()['copy'](_0x11c030['matrixWorld'])['invert']() : new THREE['Matrix4']()['getInverse'](_0x11c030['matrixWorld']), _0x29274f = new THREE['Vector3']()['setFromMatrixPosition'](_0x4f079c['matrixWorld'])['applyMatrix4'](_0x5c3027), _0x51c2c6 = 0x0;
        try {
            var _0x46523f = state['_hair3Dneutral'] || state['hair3Dmannequin'];
            if (_0x46523f && typeof _0x46523f['CY'] === 'number')
                _0x51c2c6 = _0x46523f['CY'];
            else {
                if (typeof SCALP_CENTER_Y !== 'undefined')
                    _0x51c2c6 = SCALP_CENTER_Y;
            }
        } catch (_0x57f520) {
        }
        return _0x1e70a3['_dbg'] = {
            'depth': !!_0x2fc672,
            'center': _0x51c2c6
        }, function (_0x9d2f4d) {
            if (_0x1e70a3['occlude']) {
                var _0x4cbbfe = _0x9d2f4d['x'], _0x14ec83 = _0x9d2f4d['y'] - _0x51c2c6, _0x18dbca = _0x9d2f4d['z'];
                if (_0x4cbbfe * (_0x29274f['x'] - _0x9d2f4d['x']) + _0x14ec83 * (_0x29274f['y'] - _0x9d2f4d['y']) + _0x18dbca * (_0x29274f['z'] - _0x9d2f4d['z']) < _0x1e70a3['facingMin'] * Math['sqrt'](_0x4cbbfe * _0x4cbbfe + _0x14ec83 * _0x14ec83 + _0x18dbca * _0x18dbca) * Math['hypot'](_0x29274f['x'] - _0x9d2f4d['x'], _0x29274f['y'] - _0x9d2f4d['y'], _0x29274f['z'] - _0x9d2f4d['z']))
                    return null;
            }
            var _0x4560da = _0x2a7e93[0x3] * _0x9d2f4d['x'] + _0x2a7e93[0x7] * _0x9d2f4d['y'] + _0x2a7e93[0xb] * _0x9d2f4d['z'] + _0x2a7e93[0xf];
            if (!(_0x4560da > 0.000001))
                return null;
            var _0x3356ca = _0x2a80b0['left'] + ((_0x2a7e93[0x0] * _0x9d2f4d['x'] + _0x2a7e93[0x4] * _0x9d2f4d['y'] + _0x2a7e93[0x8] * _0x9d2f4d['z'] + _0x2a7e93[0xc]) / _0x4560da * 0.5 + 0.5) * _0x2a80b0['width'], _0x89c39a = _0x2a80b0['top'] + (0x1 - ((_0x2a7e93[0x1] * _0x9d2f4d['x'] + _0x2a7e93[0x5] * _0x9d2f4d['y'] + _0x2a7e93[0x9] * _0x9d2f4d['z'] + _0x2a7e93[0xd]) / _0x4560da * 0.5 + 0.5)) * _0x2a80b0['height'], _0x9dbfe2 = (_0x2a7e93[0x2] * _0x9d2f4d['x'] + _0x2a7e93[0x6] * _0x9d2f4d['y'] + _0x2a7e93[0xa] * _0x9d2f4d['z'] + _0x2a7e93[0xe]) / _0x4560da * 0.5 + 0.5;
            if (_0x2fc672 && !_0x2fc672(_0x3356ca, _0x89c39a, _0x9dbfe2))
                return null;
            return [
                _0x3356ca,
                _0x89c39a
            ];
        };
    }
    _0x1e70a3['occlude'] = !![], _0x1e70a3['depthEps'] = 0.002, _0x1e70a3['facingMin'] = 0.05, _0x1e70a3['depthScale'] = 0.5;
    var _0x4a4d91 = {
        'sig': '',
        'buf': null,
        'w': 0x0,
        'h': 0x0,
        'rt': null,
        'mat': null
    };
    function _0x2600b2(_0x202ce7, _0x369898) {
        if (!_0x1e70a3['occlude'] || typeof THREE === 'undefined' || !THREE['WebGLRenderTarget'])
            return null;
        try {
            var _0x37fd21 = _0x202ce7['camera'], _0x53b19c = _0x202ce7['renderer'], _0x2293bb = Math['max'](0x10, Math['round'](_0x369898['width'] * _0x1e70a3['depthScale'])), _0x44c191 = Math['max'](0x10, Math['round'](_0x369898['height'] * _0x1e70a3['depthScale'])), _0x59fc87 = _0x1e70a3['ver'] + '|' + _0x2293bb + 'x' + _0x44c191 + '|' + _0x37fd21['matrixWorld']['elements']['join'](',') + '|' + _0x37fd21['projectionMatrix']['elements']['join'](',') + '|' + _0x202ce7['headGroup']['matrixWorld']['elements']['join'](',') + '|' + (state['_hair3Dneutral'] ? 0x1 : 0x0);
            if (_0x59fc87 !== _0x4a4d91['sig'] || !_0x4a4d91['buf']) {
                if (!_0x4a4d91['rt'] || _0x4a4d91['w'] !== _0x2293bb || _0x4a4d91['h'] !== _0x44c191) {
                    if (_0x4a4d91['rt'])
                        _0x4a4d91['rt']['dispose']();
                    _0x4a4d91['rt'] = new THREE['WebGLRenderTarget'](_0x2293bb, _0x44c191, {
                        'minFilter': THREE['NearestFilter'],
                        'magFilter': THREE['NearestFilter'],
                        'format': THREE['RGBAFormat'],
                        'type': THREE['UnsignedByteType']
                    }), _0x4a4d91['buf'] = new Uint8Array(_0x2293bb * _0x44c191 * 0x4), _0x4a4d91['w'] = _0x2293bb, _0x4a4d91['h'] = _0x44c191;
                }
                if (!_0x4a4d91['mat'])
                    _0x4a4d91['mat'] = new THREE['MeshDepthMaterial']({
                        'depthPacking': THREE['RGBADepthPacking'],
                        'side': THREE['DoubleSide']
                    });
                var _0x15b727 = _0x53b19c['getRenderTarget'](), _0x402fb6 = _0x202ce7['scene']['overrideMaterial'], _0x2c5734 = _0x202ce7['scene']['background'], _0x36b031 = new THREE['Color'](), _0xd452b1 = _0x53b19c['getClearAlpha']();
                _0x53b19c['getClearColor'](_0x36b031), _0x202ce7['scene']['overrideMaterial'] = _0x4a4d91['mat'], _0x202ce7['scene']['background'] = null, _0x53b19c['setRenderTarget'](_0x4a4d91['rt']), _0x53b19c['setClearColor'](0xffffff, 0x1), _0x53b19c['clear'](!![], !![], !![]), _0x53b19c['render'](_0x202ce7['scene'], _0x37fd21), _0x53b19c['readRenderTargetPixels'](_0x4a4d91['rt'], 0x0, 0x0, _0x2293bb, _0x44c191, _0x4a4d91['buf']), _0x53b19c['setRenderTarget'](_0x15b727), _0x202ce7['scene']['overrideMaterial'] = _0x402fb6, _0x202ce7['scene']['background'] = _0x2c5734, _0x53b19c['setClearColor'](_0x36b031, _0xd452b1), _0x4a4d91['sig'] = _0x59fc87;
            }
            var _0x1b1f23 = _0x4a4d91['buf'], _0x33bdce = _0x4a4d91['w'], _0x13d41c = _0x4a4d91['h'], _0x46b81b = _0x1e70a3['depthEps'], _0x13c7eb = 0xff / 0x100 / 0x1000000, _0x45c59d = 0xff / 0x100 / 0x10000, _0xda0ca2 = 0xff / 0x100 / 0x100, _0x48ec55 = 0xff / 0x100;
            return function (_0x4a31e5, _0x8e99b1, _0x17b266) {
                var _0x1e6081 = Math['floor']((_0x4a31e5 - _0x369898['left']) / _0x369898['width'] * _0x33bdce), _0x1f1432 = Math['floor']((0x1 - (_0x8e99b1 - _0x369898['top']) / _0x369898['height']) * _0x13d41c);
                if (_0x1e6081 < 0x0 || _0x1f1432 < 0x0 || _0x1e6081 >= _0x33bdce || _0x1f1432 >= _0x13d41c)
                    return !![];
                var _0x1b1a6f = 0x0;
                for (var _0x2fab4f = -0x1; _0x2fab4f <= 0x1; _0x2fab4f++)
                    for (var _0xb2656a = -0x1; _0xb2656a <= 0x1; _0xb2656a++) {
                        var _0x29c24c = _0x1e6081 + _0xb2656a, _0x951d7e = _0x1f1432 + _0x2fab4f;
                        if (_0x29c24c < 0x0 || _0x951d7e < 0x0 || _0x29c24c >= _0x33bdce || _0x951d7e >= _0x13d41c)
                            continue;
                        var _0x5d5898 = (_0x951d7e * _0x33bdce + _0x29c24c) * 0x4, _0x108d33 = (_0x1b1f23[_0x5d5898] * _0x13c7eb + _0x1b1f23[_0x5d5898 + 0x1] * _0x45c59d + _0x1b1f23[_0x5d5898 + 0x2] * _0xda0ca2 + _0x1b1f23[_0x5d5898 + 0x3] * _0x48ec55) / 0xff;
                        if (_0x108d33 > _0x1b1a6f)
                            _0x1b1a6f = _0x108d33;
                    }
                return _0x17b266 <= _0x1b1a6f + _0x46b81b;
            };
        } catch (_0x3447cd) {
            return _0x1e70a3['_depthErr'] = String(_0x3447cd && _0x3447cd['message'] || _0x3447cd), null;
        }
    }
    function _0x59969a(_0x26fc5a, _0x118098, _0x23b6b3, _0x56e513, _0xee9cae, _0x516f41) {
        var _0x62c3ae = _0xee9cae - _0x23b6b3, _0x1c9733 = _0x516f41 - _0x56e513, _0x1468f5 = _0x62c3ae * _0x62c3ae + _0x1c9733 * _0x1c9733, _0x43cd5d = _0x1468f5 ? ((_0x26fc5a - _0x23b6b3) * _0x62c3ae + (_0x118098 - _0x56e513) * _0x1c9733) / _0x1468f5 : 0x0;
        _0x43cd5d = _0x43cd5d < 0x0 ? 0x0 : _0x43cd5d > 0x1 ? 0x1 : _0x43cd5d;
        var _0x8a99ac = _0x23b6b3 + _0x43cd5d * _0x62c3ae - _0x26fc5a, _0x435f22 = _0x56e513 + _0x43cd5d * _0x1c9733 - _0x118098;
        return _0x8a99ac * _0x8a99ac + _0x435f22 * _0x435f22;
    }
    var _0x11768a = null;
    function _0x26f047(_0x55a750) {
        _0x142ee0();
        var _0x351546 = _0x34147b();
        if (!_0x351546)
            return null;
        var _0x354fb4 = _0x32574a(), _0x237619 = [];
        for (var _0x3e75bb = 0x0; _0x3e75bb < _0x354fb4['length']; _0x3e75bb++) {
            var _0x167a25 = _0x354fb4[_0x3e75bb], _0x31b18c = _0x3c2092(_0x167a25);
            if (!_0x31b18c || !_0x167a25['pts'] || _0x167a25['pts']['length'] < 0x2)
                continue;
            var _0x279ce9 = [], _0x32bb39 = Infinity, _0x6f50bf = Infinity, _0x2531b0 = -Infinity, _0xcf8c75 = -Infinity;
            for (var _0x12f261 = 0x0; _0x12f261 < _0x167a25['pts']['length']; _0x12f261++) {
                var _0x415618 = _0x351546(_0x167a25['pts'][_0x12f261]);
                _0x279ce9['push'](_0x415618);
                if (_0x415618) {
                    if (_0x415618[0x0] < _0x32bb39)
                        _0x32bb39 = _0x415618[0x0];
                    if (_0x415618[0x0] > _0x2531b0)
                        _0x2531b0 = _0x415618[0x0];
                    if (_0x415618[0x1] < _0x6f50bf)
                        _0x6f50bf = _0x415618[0x1];
                    if (_0x415618[0x1] > _0xcf8c75)
                        _0xcf8c75 = _0x415618[0x1];
                }
            }
            _0x237619['push']({
                'k': _0x31b18c,
                'line': _0x279ce9,
                'bb': [
                    _0x32bb39,
                    _0x6f50bf,
                    _0x2531b0,
                    _0xcf8c75
                ]
            });
        }
        return {
            'id': _0x55a750['pointerId'],
            'x': _0x55a750['clientX'],
            'y': _0x55a750['clientY'],
            'type': _0x55a750['pointerType'],
            'proj': _0x237619,
            'added': [],
            'last': null
        };
    }
    function _0x4a74db(_0x5c1cb3, _0x48a656) {
        if (!_0x11768a)
            return;
        var _0x5c99e4 = _0x1e70a3['brush'], _0x53b429 = _0x5c99e4 * _0x5c99e4, _0x3d5161 = ![], _0x5ac748 = [[
                    _0x5c1cb3,
                    _0x48a656
                ]];
        if (_0x11768a['last']) {
            var _0x519ebe = _0x5c1cb3 - _0x11768a['last'][0x0], _0x54deb5 = _0x48a656 - _0x11768a['last'][0x1], _0x768f8b = Math['floor'](Math['hypot'](_0x519ebe, _0x54deb5) / (_0x5c99e4 * 0.5));
            for (var _0x5734ea = 0x1; _0x5734ea < _0x768f8b; _0x5734ea++)
                _0x5ac748['push']([
                    _0x11768a['last'][0x0] + _0x519ebe * _0x5734ea / _0x768f8b,
                    _0x11768a['last'][0x1] + _0x54deb5 * _0x5734ea / _0x768f8b
                ]);
        }
        _0x11768a['last'] = [
            _0x5c1cb3,
            _0x48a656
        ];
        for (var _0x49614b = 0x0; _0x49614b < _0x11768a['proj']['length']; _0x49614b++) {
            var _0xa25fb6 = _0x11768a['proj'][_0x49614b];
            if (_0x1e70a3['keys']['has'](_0xa25fb6['k']))
                continue;
            var _0x33bf27 = ![];
            for (var _0x53f821 = 0x0; _0x53f821 < _0x5ac748['length'] && !_0x33bf27; _0x53f821++) {
                var _0x378767 = _0x5ac748[_0x53f821][0x0], _0x2f8d15 = _0x5ac748[_0x53f821][0x1];
                if (_0x378767 < _0xa25fb6['bb'][0x0] - _0x5c99e4 || _0x378767 > _0xa25fb6['bb'][0x2] + _0x5c99e4 || _0x2f8d15 < _0xa25fb6['bb'][0x1] - _0x5c99e4 || _0x2f8d15 > _0xa25fb6['bb'][0x3] + _0x5c99e4)
                    continue;
                for (var _0x4b0b83 = 0x1; _0x4b0b83 < _0xa25fb6['line']['length']; _0x4b0b83++) {
                    var _0xd08ebc = _0xa25fb6['line'][_0x4b0b83 - 0x1], _0xf35708 = _0xa25fb6['line'][_0x4b0b83];
                    if (_0xd08ebc && _0xf35708 && _0x59969a(_0x378767, _0x2f8d15, _0xd08ebc[0x0], _0xd08ebc[0x1], _0xf35708[0x0], _0xf35708[0x1]) <= _0x53b429) {
                        _0x33bf27 = !![];
                        break;
                    }
                }
            }
            _0x33bf27 && (_0x1e70a3['keys']['add'](_0xa25fb6['k']), _0x11768a['added']['push'](_0xa25fb6['k']), _0x3d5161 = !![]);
        }
        _0x3d5161 && (_0x1e70a3['ver']++, _0x5ca6df());
    }
    function _0x86daa1() {
        if (!_0x11768a)
            return;
        if (_0x11768a['added']['length']) {
            _0x1e70a3['history']['push'](_0x11768a['added']);
            if (_0x1e70a3['history']['length'] > _0x1e70a3['maxUndo'])
                _0x1e70a3['history']['shift']();
        }
        _0x11768a = null, _0x5ca6df();
    }
    _0x1e70a3['ver'] = 0x0;
    function _0x1ee10c() {
        var _0x523dcf = _0x1e70a3['history']['pop']();
        if (!_0x523dcf)
            return;
        _0x523dcf['forEach'](function (_0x1d1deb) {
            _0x1e70a3['keys']['delete'](_0x1d1deb);
        }), _0x1e70a3['ver']++, _0x5ca6df();
    }
    function _0x31d9b1() {
        if (!_0x1e70a3['keys']['size'])
            return;
        if (_0x1e70a3['adjust'] && _0x2fb77(_0x1e70a3['cur']['p']))
            _0x1e70a3['groups']['push']({
                'id': _0x1e70a3['cur']['id'],
                'keys': new Set(_0x1e70a3['keys']),
                'p': _0x1e70a3['cur']['p'],
                'v': _0x1e70a3['cur']['v']
            });
        _0x1e70a3['keys']['clear'](), _0x1e70a3['history']['length'] = 0x0, _0x1e70a3['cur'] = _0x1d44bc(_0x1e70a3['keys']), _0x36fa25 = JSON['stringify'](_0x1e70a3['cur']['p']), _0x1e70a3['ver']++, _0x5ca6df();
    }
    var _0x1025e4 = null, _0x4a4647 = null, _0x2dc821 = 0x0;
    function _0x4af7f2() {
        !_0x1025e4 && (_0x1025e4 = document['createElement']('canvas'), _0x1025e4['id'] = 'strandSelectHL', _0x1025e4['style']['cssText'] = 'position:fixed;left:0;top:0;pointer-events:none;z-index:58;display:none;', document['body']['appendChild'](_0x1025e4)), !_0x4a4647 && (_0x4a4647 = document['createElement']('div'), _0x4a4647['id'] = 'strandSelectCursor', _0x4a4647['style']['cssText'] = 'position:fixed;left:0;top:0;pointer-events:none;z-index:61;display:none;border-radius:50%;' + 'border:2px\x20solid\x20rgba(255,255,255,.7);box-shadow:0\x200\x200\x201px\x20rgba(0,0,0,.45),inset\x200\x200\x200\x201px\x20rgba(0,0,0,.35);background:rgba(255,255,255,.08);', document['body']['appendChild'](_0x4a4647));
    }
    function _0x19ac70(_0xa3ec85, _0x4bb491) {
        _0x4af7f2();
        var _0x4ff83f = _0x1e70a3['brush'] * 0x2;
        _0x4a4647['style']['width'] = _0x4ff83f + 'px', _0x4a4647['style']['height'] = _0x4ff83f + 'px', _0x4a4647['style']['left'] = _0xa3ec85 - _0x1e70a3['brush'] + 'px', _0x4a4647['style']['top'] = _0x4bb491 - _0x1e70a3['brush'] + 'px', _0x4a4647['style']['display'] = 'block';
    }
    function _0x440cea() {
        if (_0x4a4647)
            _0x4a4647['style']['display'] = 'none';
    }
    var _0x37047a = '';
    function _0x4b242f() {
        _0x2dc821 = 0x0, _0x4af7f2();
        var _0x132fd5 = _0x4c3db0();
        if (!_0x1e70a3['enabled'] || _0x2ae3d8() !== 'adjust' || !_0x132fd5 || !_0x1e70a3['keys']['size']) {
            _0x1025e4['style']['display'] = 'none', _0x37047a = '', _0x2e8651();
            return;
        }
        var _0x408791 = _0x34147b();
        if (!_0x408791) {
            _0x1025e4['style']['display'] = 'none', _0x2e8651();
            return;
        }
        var _0x4b4a46 = window['devicePixelRatio'] || 0x1, _0x1e3cc5 = window['innerWidth'], _0x1cd7cc = window['innerHeight'];
        (_0x1025e4['width'] !== Math['round'](_0x1e3cc5 * _0x4b4a46) || _0x1025e4['height'] !== Math['round'](_0x1cd7cc * _0x4b4a46)) && (_0x1025e4['width'] = Math['round'](_0x1e3cc5 * _0x4b4a46), _0x1025e4['height'] = Math['round'](_0x1cd7cc * _0x4b4a46), _0x1025e4['style']['width'] = _0x1e3cc5 + 'px', _0x1025e4['style']['height'] = _0x1cd7cc + 'px');
        var _0x5034d9 = _0x1025e4['getContext']('2d');
        _0x5034d9['setTransform'](_0x4b4a46, 0x0, 0x0, _0x4b4a46, 0x0, 0x0), _0x5034d9['clearRect'](0x0, 0x0, _0x1e3cc5, _0x1cd7cc);
        var _0x498afa = _0x132fd5['renderer']['domElement']['getBoundingClientRect']();
        _0x5034d9['save'](), _0x5034d9['beginPath'](), _0x5034d9['rect'](_0x498afa['left'], _0x498afa['top'], _0x498afa['width'], _0x498afa['height']), _0x5034d9['clip'](), _0x5034d9['lineJoin'] = 'round', _0x5034d9['lineCap'] = 'round', _0x5034d9['strokeStyle'] = 'rgba(255,255,255,.35)', _0x5034d9['lineWidth'] = 1.6, _0x5034d9['beginPath']();
        var _0x15c6f5 = _0x32574a();
        for (var _0x32897f = 0x0; _0x32897f < _0x15c6f5['length']; _0x32897f++) {
            if (!_0x5a0566(_0x15c6f5[_0x32897f]))
                continue;
            var _0x4d624f = _0x15c6f5[_0x32897f]['pts'], _0x3bfc1a = ![];
            for (var _0x2d38ba = 0x0; _0x2d38ba < _0x4d624f['length']; _0x2d38ba++) {
                var _0x4a31e9 = _0x408791(_0x4d624f[_0x2d38ba]);
                if (!_0x4a31e9) {
                    _0x3bfc1a = ![];
                    continue;
                }
                if (_0x3bfc1a)
                    _0x5034d9['lineTo'](_0x4a31e9[0x0], _0x4a31e9[0x1]);
                else
                    _0x5034d9['moveTo'](_0x4a31e9[0x0], _0x4a31e9[0x1]), _0x3bfc1a = !![];
            }
        }
        _0x5034d9['stroke'](), _0x5034d9['restore'](), _0x1025e4['style']['display'] = 'block', _0x2e8651();
    }
    function _0x2e8651() {
        if (_0x2dc821)
            return;
        _0x2dc821 = requestAnimationFrame(function () {
            _0x2dc821 = 0x0;
            var _0x4f5ca2 = _0x4c3db0(), _0x5e0c5e = '';
            if (_0x4f5ca2 && _0x1e70a3['keys']['size'] && _0x2ae3d8() === 'adjust') {
                var _0x69aad0 = _0x4f5ca2['camera']['matrixWorld']['elements'], _0x465cee = _0x4f5ca2['headGroup']['matrixWorld']['elements'], _0x4db7ab = _0x4f5ca2['renderer']['domElement']['getBoundingClientRect']();
                _0x5e0c5e = _0x1e70a3['ver'] + '|' + _0x69aad0['join'](',') + '|' + _0x465cee['join'](',') + '|' + _0x4db7ab['left'] + ',' + _0x4db7ab['top'] + ',' + _0x4db7ab['width'] + ',' + _0x4db7ab['height'] + '|' + (state['_hair3Dneutral'] ? 0x1 : 0x0);
            }
            if (_0x5e0c5e !== _0x37047a)
                _0x37047a = _0x5e0c5e, _0x4b242f();
            else
                _0x2e8651();
        });
    }
    function _0x12c1c8(_0x48d137) {
        var _0x5a741f = _0x4c3db0();
        return !!(_0x5a741f && _0x48d137['target'] === _0x5a741f['renderer']['domElement']);
    }
    function _0x219bd4() {
        return _0x1e70a3['enabled'] && _0x1e70a3['on'] && _0x2ae3d8() === 'adjust';
    }
    var _0xceb27c = ![];
    document['addEventListener']('pointerdown', function (_0x186e4c) {
        if (_0xceb27c || !_0x219bd4() || !_0x12c1c8(_0x186e4c))
            return;
        if (_0x11768a) {
            var _0x6efd4a = _0x11768a;
            _0x11768a['added']['forEach'](function (_0x18c5a3) {
                _0x1e70a3['keys']['delete'](_0x18c5a3);
            }), _0x11768a = null, _0x1e70a3['ver']++, _0x5ca6df(), _0x440cea();
            try {
                _0xceb27c = !![], _0x186e4c['target']['dispatchEvent'](new PointerEvent('pointerdown', {
                    'pointerId': _0x6efd4a['id'],
                    'clientX': _0x6efd4a['x'],
                    'clientY': _0x6efd4a['y'],
                    'bubbles': !![],
                    'isPrimary': !![],
                    'button': 0x0,
                    'pointerType': _0x6efd4a['type'] || 'touch'
                }));
            } catch (_0x483d68) {
            } finally {
                _0xceb27c = ![];
            }
            return;
        }
        if (_0x186e4c['button'] !== 0x0)
            return;
        _0x186e4c['stopPropagation'](), _0x186e4c['preventDefault'](), _0x11768a = _0x26f047(_0x186e4c);
        if (!_0x11768a)
            return;
        _0x19ac70(_0x186e4c['clientX'], _0x186e4c['clientY']), _0x4a74db(_0x186e4c['clientX'], _0x186e4c['clientY']);
    }, !![]), document['addEventListener']('pointermove', function (_0x316aba) {
        if (!_0x219bd4()) {
            _0x440cea();
            return;
        }
        if (_0x11768a && _0x316aba['pointerId'] === _0x11768a['id']) {
            _0x316aba['stopPropagation'](), _0x316aba['preventDefault'](), _0x19ac70(_0x316aba['clientX'], _0x316aba['clientY']), _0x4a74db(_0x316aba['clientX'], _0x316aba['clientY']);
            return;
        }
        if (!_0x11768a && _0x316aba['pointerType'] === 'mouse') {
            if (_0x12c1c8(_0x316aba))
                _0x19ac70(_0x316aba['clientX'], _0x316aba['clientY']);
            else
                _0x440cea();
        }
    }, !![]);
    function _0x2e4296(_0x3085b9) {
        if (!_0x11768a || _0x3085b9['pointerId'] !== _0x11768a['id'])
            return;
        _0x3085b9['stopPropagation'](), _0x86daa1();
        if (_0x3085b9['pointerType'] !== 'mouse')
            _0x440cea();
    }
    window['addEventListener']('pointerup', _0x2e4296, !![]), window['addEventListener']('pointercancel', _0x2e4296, !![]);
    var _0x22176a = {};
    function _0x7b22a0() {
        _0x142ee0();
        var _0x7b22a1 = _0x32574a() || [], _0x7b22a2 = [];
        for (var _0x7b22a3 = 0x0; _0x7b22a3 < _0x7b22a1['length']; _0x7b22a3++) {
            var _0x7b22a4 = _0x3c2092(_0x7b22a1[_0x7b22a3]);
            if (_0x7b22a4 == null || _0x1e70a3['keys']['has'](_0x7b22a4))
                continue;
            _0x1e70a3['keys']['add'](_0x7b22a4), _0x7b22a2['push'](_0x7b22a4);
        }
        if (_0x7b22a2['length']) {
            _0x1e70a3['history']['push'](_0x7b22a2);
            if (_0x1e70a3['history']['length'] > _0x1e70a3['maxUndo'])
                _0x1e70a3['history']['shift']();
            _0x1e70a3['ver']++;
        }
        _0x5ca6df();
    }
    function _0x5ca6df() {
        if (_0x22176a['all'])
            _0x22176a['all']['textContent'] = _0x531aaf('\uc804\uccb4\x20\uc120\ud0dd', 'Select\x20all');
        _0x22176a['sel'] && (_0x22176a['sel']['textContent'] = _0x1e70a3['on'] ? _0x531aaf('가닥\x20선택\x20중\x20✓', 'Selecting\x20✓') : _0x531aaf('가닥\x20선택하기', 'Select\x20strands'), _0x22176a['sel']['classList']['toggle']('btn-primary', _0x1e70a3['on']), _0x22176a['sel']['classList']['toggle']('btn-ghost', !_0x1e70a3['on']));
        if (_0x22176a['clear'])
            _0x22176a['clear']['disabled'] = !_0x1e70a3['keys']['size'];
        if (_0x22176a['undo'])
            _0x22176a['undo']['disabled'] = !_0x1e70a3['history']['length'];
        if (_0x22176a['count'])
            _0x22176a['count']['textContent'] = (_0x1e70a3['keys']['size'] ? _0x531aaf('선택\x20' + _0x1e70a3['keys']['size'] + '가닥\x20·\x20아래\x20커트·펌\x20조정이\x20이\x20가닥에\x20적용돼요', _0x1e70a3['keys']['size'] + '\x20strands\x20selected\x20·\x20adjustments\x20below\x20apply\x20to\x20them') : _0x531aaf('선택\x20없음\x20·\x20가닥을\x20고르면\x20아래\x20조정이\x20그\x20가닥에만\x20들어가요', 'Nothing\x20selected\x20·\x20pick\x20strands\x20to\x20adjust\x20them')) + (_0x1e70a3['groups'] && _0x1e70a3['groups']['length'] ? _0x531aaf('\x20·\x20조정\x20묶음\x20' + _0x1e70a3['groups']['length'] + '개', '\x20·\x20' + _0x1e70a3['groups']['length'] + '\x20adjusted\x20sets') : '');
        if (typeof _0x143e0f === 'function' && _0x1e70a3['cur'])
            _0x143e0f();
        if (_0x22176a['label'])
            _0x22176a['label']['textContent'] = _0x531aaf('붓\x20굵기', 'Brush\x20size');
        if (_0x22176a['val'])
            _0x22176a['val']['textContent'] = _0x1e70a3['brush'] * 0x2 + 'px';
        if (_0x22176a['clear'])
            _0x22176a['clear']['textContent'] = _0x531aaf('선택\x20해제', 'Clear');
        if (_0x22176a['undo'])
            _0x22176a['undo']['textContent'] = _0x531aaf('↶\x20되돌리기', '↶\x20Undo');
        _0x2e8651();
    }
    function _0x1ff4d6(_0x3e7622) {
        _0x1e70a3['on'] = _0x3e7622 == null ? !_0x1e70a3['on'] : !!_0x3e7622;
        if (_0x1e70a3['on']) {
            try {
                if (typeof COMB3D !== 'undefined' && COMB3D['on'])
                    COMB3D['toggle'](![]);
            } catch (_0x49f85f) {
            }
            try {
                if (typeof ERASE_STRAND !== 'undefined' && ERASE_STRAND['on'])
                    ERASE_STRAND['toggle'](![]);
            } catch (_0x80a06a) {
            }
            _0x1554ef(_0x531aaf('한\x20손가락으로\x20머리\x20위를\x20칠하면\x20가닥이\x20선택돼요\x20·\x20두\x20손가락은\x20이동·확대', 'Paint\x20over\x20the\x20hair\x20with\x20one\x20finger\x20to\x20select\x20·\x20two\x20fingers\x20move\x20/\x20zoom'));
        } else
            _0x440cea();
        try {
            var _0x25c180 = _0x4c3db0() && _0x4c3db0()['renderer']['domElement'];
            if (_0x25c180)
                _0x25c180['style']['cursor'] = _0x1e70a3['on'] ? 'none' : '';
        } catch (_0x2e1154) {
        }
        _0x5ca6df();
    }
    document['addEventListener']('click', function (_0xb488ec) {
        var _0x22d140 = _0xb488ec['target'] && _0xb488ec['target']['closest'] && _0xb488ec['target']['closest']('#comb3dBtn,#eraseStrandBtn');
        if (_0x22d140 && _0x1e70a3['on'])
            setTimeout(function () {
                _0x1ff4d6(![]);
            }, 0x0);
        if (_0xb488ec['target'] && _0xb488ec['target']['closest'] && _0xb488ec['target']['closest']('#langToggle'))
            setTimeout(_0x5ca6df, 0x0);
    }, !![]);
    var _0x1fdb3f = [
        '#screen-adjust\x20#angleSwitch',
        '#screen-adjust\x20#gySectionBar',
        '#screen-adjust\x20#gyModeBtn'
    ];
    function _0x4cfe52(_0x322d76) {
        var _0x302d0f = document['getElementById']('strandSelectLegacyCss');
        if (_0x322d76) {
            if (_0x302d0f)
                _0x302d0f['remove']();
            return;
        }
        if (_0x302d0f)
            return;
        _0x302d0f = document['createElement']('style'), _0x302d0f['id'] = 'strandSelectLegacyCss', _0x302d0f['textContent'] = _0x1fdb3f['join'](',') + '{display:none\x20!important;}' + '#strandSelectBar{display:flex;flex-direction:column;gap:10px;}' + '#strandSelectBar\x20.ss-row{display:flex;gap:8px;}' + '#strandSelectBar\x20.ss-row\x20.btn{flex:1;font-size:13px;padding:10px;}' + '#strandSelectBar\x20.ss-row\x20.btn:disabled{opacity:.4;}' + '#strandSelectBar\x20.ss-brush{display:flex;align-items:center;gap:10px;font-size:12px;}' + '#strandSelectBar\x20.ss-brush\x20input{flex:1;accent-color:#ffffff;}' + '#strandSelectBar\x20.ss-dot{flex-shrink:0;border-radius:50%;background:rgba(255,255,255,.6);}' + '#strandSelectBar\x20.ss-count{font-size:11px;opacity:.7;text-align:center;}', document['head']['appendChild'](_0x302d0f);
    }
    function _0x21e841() {
        var _0x6f875d = document['querySelector']('#screen-adjust\x20.adjust-controls');
        if (!_0x6f875d || document['getElementById']('strandSelectBar'))
            return;
        _0x4cfe52(![]);
        var _0x2af89f = document['createElement']('div');
        _0x2af89f['id'] = 'strandSelectBar', _0x2af89f['innerHTML'] = '<div\x20class=\x22ss-row\x22\x20style=\x22display:flex;gap:6px;\x22>' + '<button\x20type=\x22button\x22\x20class=\x22btn\x20btn-ghost\x22\x20id=\x22ssSelectBtn\x22\x20style=\x22flex:1;font-size:14px;padding:12px;\x22></button>' + '<button\x20type=\x22button\x22\x20class=\x22btn\x20btn-ghost\x22\x20id=\x22ssSelectAllBtn\x22\x20style=\x22font-size:14px;padding:12px;\x22></button>' + '</div>' + '<div\x20class=\x22ss-row\x22>' + '<button\x20type=\x22button\x22\x20class=\x22btn\x20btn-ghost\x22\x20id=\x22ssClearBtn\x22></button>' + '<button\x20type=\x22button\x22\x20class=\x22btn\x20btn-ghost\x22\x20id=\x22ssUndoBtn\x22></button>' + '</div>' + '<div\x20class=\x22ss-brush\x22><span\x20id=\x22ssBrushLabel\x22></span>' + '<input\x20type=\x22range\x22\x20id=\x22ssBrush\x22\x20min=\x22' + _0x1e70a3['minBrush'] + '\x22\x20max=\x22' + _0x1e70a3['maxBrush'] + '\x22\x20step=\x221\x22\x20value=\x22' + _0x1e70a3['brush'] + '\x22>' + '<span\x20class=\x22ss-dot\x22\x20id=\x22ssBrushDot\x22></span><span\x20id=\x22ssBrushVal\x22\x20style=\x22min-width:40px;text-align:right;\x22></span></div>' + '<div\x20class=\x22ss-count\x22\x20id=\x22ssCount\x22></div>', _0x6f875d['insertBefore'](_0x2af89f, _0x6f875d['firstChild']), _0x22176a['sel'] = _0x2af89f['querySelector']('#ssSelectBtn'), _0x22176a['clear'] = _0x2af89f['querySelector']('#ssClearBtn'), _0x22176a['undo'] = _0x2af89f['querySelector']('#ssUndoBtn'), _0x22176a['label'] = _0x2af89f['querySelector']('#ssBrushLabel'), _0x22176a['val'] = _0x2af89f['querySelector']('#ssBrushVal'), _0x22176a['count'] = _0x2af89f['querySelector']('#ssCount'), _0x22176a['all'] = _0x2af89f['querySelector']('#ssSelectAllBtn'), _0x22176a['all']['addEventListener']('click', _0x7b22a0);
        var _0x64c1aa = _0x2af89f['querySelector']('#ssBrush'), _0x22bf0f = _0x2af89f['querySelector']('#ssBrushDot');
        function _0x21a48f() {
            var _0x5e6986 = Math['max'](0x4, Math['min'](0x1c, _0x1e70a3['brush'] * 0.6));
            _0x22bf0f['style']['width'] = _0x5e6986 + 'px', _0x22bf0f['style']['height'] = _0x5e6986 + 'px';
        }
        _0x64c1aa['addEventListener']('input', function () {
            _0x1e70a3['brush'] = +_0x64c1aa['value'], _0x21a48f(), _0x5ca6df();
        }), _0x22176a['sel']['addEventListener']('click', function () {
            _0x1ff4d6();
        }), _0x22176a['clear']['addEventListener']('click', _0x31d9b1), _0x22176a['undo']['addEventListener']('click', _0x1ee10c), _0x21a48f(), _0x5ca6df();
    }
    if (document['readyState'] === 'loading')
        document['addEventListener']('DOMContentLoaded', _0x21e841);
    else
        _0x21e841();
    _0x1e70a3['adjust'] = !![];
    var _0x524ef3 = {
        'length': 0x32,
        'density': 0x64,
        'curl': 0x0,
        'wave': 0x32,
        'curlDir': 0x0,
        'color': null
    };
    _0x1e70a3['SUPPORTED'] = [
        'length',
        'density',
        'curl',
        'wave',
        'curlDir',
        'color'
    ];
    var _0x40929b = 0x0;
    function _0x1d44bc(_0x413fb1) {
        return {
            'id': ++_0x40929b,
            'keys': _0x413fb1 || new Set(),
            'p': Object['assign']({}, _0x524ef3),
            'v': 0x0
        };
    }
    _0x1e70a3['groups'] = [], _0x1e70a3['cur'] = _0x1d44bc(_0x1e70a3['keys']);
    function _0x2fb77(_0x18fd16) {
        for (var _0x11a3a7 in _0x524ef3)
            if (_0x18fd16[_0x11a3a7] !== _0x524ef3[_0x11a3a7] && !(_0x18fd16[_0x11a3a7] == null && _0x524ef3[_0x11a3a7] == null))
                return !![];
        return ![];
    }
    _0x1e70a3['err'] = [];
    function _0x3979f1(_0x531e48, _0x343b8e) {
        var _0x25cafd = _0x531e48 + ':\x20' + (_0x343b8e && _0x343b8e['message'] || _0x343b8e);
        if (_0x1e70a3['err']['length'] < 0x32)
            _0x1e70a3['err']['push'](_0x25cafd);
        try {
            FALLBACK['err']('62\x20선택\x20가닥\x20조정\x20' + _0x531e48, _0x343b8e);
        } catch (_0x2284bc) {
            console['warn']('[가닥\x20선택]', _0x25cafd);
        }
    }
    try {
        typeof SECTIONS !== 'undefined' && !SECTIONS['sel'] && (SECTIONS['sel'] = Object['assign']({}, SECTIONS['crown'] || {}, {
            'id': 'sel',
            'label': '선택\x20가닥',
            'labelEn': 'SELECTED',
            'desc': '붓으로\x20고른\x20가닥',
            'visibleIn': [
                'front',
                'left',
                'right',
                'back'
            ],
            'params': [
                'length',
                'curl'
            ],
            'defaults': Object['assign']({
                'technique': 'uniform',
                'elevation': 0x0,
                'texture': 0x0
            }, _0x524ef3)
        }));
        if (typeof state !== 'undefined' && state['sections'])
            state['sections']['sel'] = _0x1e70a3['cur']['p'];
    } catch (_0x25c1c7) {
        _0x3979f1('섹션\x20등록', _0x25c1c7);
    }
    try {
        if (typeof gyParamAppliesTo === 'function') {
            var _0x54e63d = gyParamAppliesTo;
            gyParamAppliesTo = function (_0x13b938, _0x5a64d0) {
                if (_0x5a64d0 === 'sel')
                    return _0x1e70a3['SUPPORTED']['indexOf'](_0x13b938['key']) >= 0x0;
                return _0x54e63d['apply'](this, arguments);
            };
        }
        if (typeof gyBuildTechniqueSelect === 'function') {
            var _0x1e9189 = gyBuildTechniqueSelect;
            gyBuildTechniqueSelect = function (_0xe04f2d) {
                if (_0xe04f2d === 'sel')
                    return document['createElement']('span');
                return _0x1e9189['apply'](this, arguments);
            };
        }
        if (typeof buildGyControls === 'function') {
            var _0x460bb5 = buildGyControls, _0x296985 = function () {
                    if (typeof state !== 'undefined' && state['activePanelSection'] === 'sel') {
                        var _0xcf9517 = state['gyAllMode'];
                        state['gyAllMode'] = ![];
                        try {
                            return _0x460bb5['apply'](this, arguments);
                        } finally {
                            state['gyAllMode'] = _0xcf9517;
                        }
                    }
                    return _0x460bb5['apply'](this, arguments);
                };
            window['buildGyControls'] = _0x296985, buildGyControls = _0x296985;
        }
        if (typeof gyBuildRecipeNote === 'function') {
            var _0x1dc17e = gyBuildRecipeNote;
            gyBuildRecipeNote = function (_0x169bde) {
                if (_0x169bde === 'sel')
                    return document['createElement']('span');
                return _0x1dc17e['apply'](this, arguments);
            };
        }
    } catch (_0x24cd63) {
        _0x3979f1('패널\x20손잡이\x20거르기', _0x24cd63);
    }
    var _0x3b4a6d = null;
    function _0x143e0f() {
        try {
            if (typeof state === 'undefined' || !state['sections'])
                return;
            state['sections']['sel'] = _0x1e70a3['cur']['p'];
            var _0x2806bd = _0x1e70a3['adjust'] && _0x1e70a3['keys']['size'] > 0x0;
            if (_0x2806bd && state['activePanelSection'] !== 'sel') {
                _0x3b4a6d = state['activePanelSection'], state['activePanelSection'] = 'sel';
                if (typeof buildGyPanel === 'function')
                    buildGyPanel();
                var _0x1607c6 = !!document['getElementById']('gyrange-sel-length');
                console['log']('[가닥\x20선택·조정]\x20조정\x20패널\x20→\x20선택\x20가닥(' + _0x1e70a3['keys']['size'] + '가닥)' + (_0x1607c6 ? '' : '\x20⚠\x20길이\x20슬라이더가\x20안\x20그려짐'));
                if (!_0x1607c6)
                    _0x3979f1('패널', new Error('선택\x20가닥\x20슬라이더(gyrange-sel-length)\x20없음'));
            } else {
                if (!_0x2806bd && state['activePanelSection'] === 'sel') {
                    state['activePanelSection'] = _0x3b4a6d && _0x3b4a6d !== 'sel' ? _0x3b4a6d : 'crown';
                    if (typeof buildGyPanel === 'function')
                        buildGyPanel();
                    console['log']('[가닥\x20선택·조정]\x20조정\x20패널\x20→\x20' + state['activePanelSection'] + '(선택\x20없음)');
                }
            }
        } catch (_0xfd6c93) {
            _0x3979f1('패널\x20바꾸기', _0xfd6c93);
        }
    }
    function _0x761079(_0x3e61e2, _0x544bd5, _0x5b66fd) {
        if (typeof state !== 'undefined' && state['sections'])
            state['sections']['sel'] = _0x1e70a3['cur']['p'];
        _0x1e70a3['cur']['v']++, _0x1e70a3['ver']++, _0x36fa25 = JSON['stringify'](_0x1e70a3['cur']['p']), _0x1ffc04(_0x3e61e2, _0x544bd5, _0x5b66fd), _0x4bf130(), _0x5ca6df();
    }
    var _0x43fe22 = 0x0;
    function _0x1ffc04(_0x25be31, _0x18969a, _0x3d2f53) {
        var _0x1407ba = Date['now']();
        if (_0x1407ba - _0x43fe22 < 0x190)
            return;
        _0x43fe22 = _0x1407ba, console['log']('[가닥\x20선택·조정]\x20' + _0x25be31 + '\x20=\x20' + _0x18969a + '\x20(' + _0x3d2f53 + ')\x20·\x20선택\x20' + _0x1e70a3['keys']['size'] + '가닥');
    }
    try {
        if (typeof onGySlider === 'function') {
            var _0x12e889 = onGySlider;
            onGySlider = function (_0x340996, _0xbe7210, _0x472893) {
                _0x1e70a3['adjust'] && _0x1e70a3['keys']['size'] && _0x340996 !== 'sel' && (console['warn']('[가닥\x20선택·조정]\x20⚠\x20선택\x20중인데\x20슬라이더가\x20' + _0x340996 + '\x20섹션으로\x20들어옴\x20→\x20선택\x20가닥으로\x20돌림'), _0x143e0f(), _0x340996 = 'sel');
                var _0x2f0f55 = _0x12e889['call'](this, _0x340996, _0xbe7210, _0x472893);
                if (_0x340996 === 'sel')
                    _0x761079(_0xbe7210, _0x472893, '슬라이더');
                return _0x2f0f55;
            };
        } else
            _0x3979f1('슬라이더\x20연결', new Error('onGySlider\x20없음'));
    } catch (_0x1f2215) {
        _0x3979f1('슬라이더\x20연결', _0x1f2215);
    }
    function _0xc29110(_0x171e20) {
        var _0x4ed7ea = _0x3c2092(_0x171e20);
        if (!_0x4ed7ea)
            return null;
        if (_0x1e70a3['cur']['keys']['has'](_0x4ed7ea) && _0x2fb77(_0x1e70a3['cur']['p']))
            return _0x1e70a3['cur'];
        for (var _0x4eecff = _0x1e70a3['groups']['length'] - 0x1; _0x4eecff >= 0x0; _0x4eecff--)
            if (_0x1e70a3['groups'][_0x4eecff]['keys']['has'](_0x4ed7ea))
                return _0x1e70a3['groups'][_0x4eecff];
        return null;
    }
    var _0x3be48e = new WeakMap(), _0x3c9a38 = {
            'n': 0x0,
            'cut': 0x0,
            'len': 0x0,
            'curl': 0x0,
            'color': 0x0,
            'fail': 0x0
        };
    function _0x5df332(_0x4fc429, _0x4b3952) {
        var _0x4e547c = _0x4b3952['id'] + ':' + _0x4b3952['v'], _0x33d50 = _0x3be48e['get'](_0x4fc429);
        if (_0x33d50 && _0x33d50['sig'] === _0x4e547c) {
            if (_0x33d50['f']) {
                for (var _0x235822 in _0x33d50['f'])
                    _0x3c9a38[_0x235822] += _0x33d50['f'][_0x235822];
            }
            return _0x33d50['out'];
        }
        var _0x5a8359 = {
                'cut': _0x3c9a38['cut'],
                'len': _0x3c9a38['len'],
                'curl': _0x3c9a38['curl'],
                'color': _0x3c9a38['color']
            }, _0x38ed27 = function (_0x42b40f) {
                var _0x493c52 = {};
                for (var _0x224016 in _0x5a8359)
                    if (_0x3c9a38[_0x224016] !== _0x5a8359[_0x224016])
                        _0x493c52[_0x224016] = _0x3c9a38[_0x224016] - _0x5a8359[_0x224016];
                return _0x3be48e['set'](_0x4fc429, {
                    'sig': _0x4e547c,
                    'out': _0x42b40f,
                    'f': _0x493c52
                }), _0x42b40f;
            }, _0x167179 = _0x4b3952['p'], _0x59af0e = _0x4fc429, _0x36e269 = _0x4fc429['pts'];
        try {
            if (typeof _0x167179['density'] === 'number' && _0x167179['density'] < 0x64) {
                var _0x34218f = typeof _0x4fc429['_ch'] === 'number' ? _0x4fc429['_ch'] : typeof _cutHash01 === 'function' ? _cutHash01(_0x4fc429) : 0x0;
                if (_0x34218f > Math['max'](0x0, _0x167179['density']) / 0x64)
                    return _0x3c9a38['cut']++, _0x38ed27(null);
            }
            if (typeof _0x167179['length'] === 'number' && _0x167179['length'] !== _0x524ef3['length'] && typeof lengthStrand3D === 'function') {
                var _0x2547f5 = typeof sectionLengthRatio === 'function' ? sectionLengthRatio('sel', _0x167179['length']) : 0x1, _0x4d4bd0 = lengthStrand3D(_0x36e269, _0x2547f5);
                _0x4d4bd0 && _0x4d4bd0['length'] >= 0x2 && (_0x36e269 = _0x4d4bd0, _0x3c9a38['len']++);
            }
            if (typeof _0x167179['curl'] === 'number' && _0x167179['curl'] > 0x0 && typeof curlStrand3D === 'function') {
                var _0x4e193c = curlStrand3D(_0x36e269, _0x167179['curl'], (typeof _0x167179['wave'] === 'number' ? _0x167179['wave'] : 0x32) / 0x64, typeof _0x167179['curlDir'] === 'number' ? _0x167179['curlDir'] : 0x0);
                _0x4e193c && _0x4e193c['length'] >= 0x2 && (_0x36e269 = _0x4e193c, _0x3c9a38['curl']++);
            }
            (_0x36e269 !== _0x4fc429['pts'] || _0x167179['color']) && (_0x59af0e = Object['assign']({}, _0x4fc429, { 'pts': _0x36e269 }), _0x167179['color'] && (_0x59af0e['color'] = _0x167179['color'], _0x59af0e['dye'] = _0x167179['color'], _0x59af0e['colors'] = null, _0x3c9a38['color']++));
        } catch (_0x476ab7) {
            _0x3c9a38['fail']++, _0x3979f1('가닥\x20조정', _0x476ab7), _0x59af0e = _0x4fc429;
        }
        return _0x38ed27(_0x59af0e);
    }
    if (typeof computeAdjustedHair3DStrands === 'function') {
        var _0x42c637 = computeAdjustedHair3DStrands;
        computeAdjustedHair3DStrands = function () {
            var _0x5af8fd = _0x42c637['apply'](this, arguments);
            try {
                if (!_0x1e70a3['enabled'] || !_0x1e70a3['adjust'] || !Array['isArray'](_0x5af8fd) || !_0x1e70a3['groups']['length'] && !_0x2fb77(_0x1e70a3['cur']['p']))
                    return _0x1e70a3['_wantLog'] && (_0x1e70a3['_wantLog'] = ![], console['log']('[가닥\x20선택·조정]\x20계산\x20—\x20바꾼\x20값\x20없음(기본값:\x20길이\x2050\x20·\x20숱\x20100\x20·\x20컬\x200)')), _0x5af8fd;
                _0x142ee0(), _0x3c9a38 = {
                    'n': 0x0,
                    'cut': 0x0,
                    'len': 0x0,
                    'curl': 0x0,
                    'color': 0x0,
                    'fail': 0x0
                };
                var _0x3ea0de = [];
                for (var _0x5767da = 0x0; _0x5767da < _0x5af8fd['length']; _0x5767da++) {
                    var _0x4ae394 = _0xc29110(_0x5af8fd[_0x5767da]);
                    if (!_0x4ae394) {
                        _0x3ea0de['push'](_0x5af8fd[_0x5767da]);
                        continue;
                    }
                    _0x3c9a38['n']++;
                    var _0x47eecb = _0x5df332(_0x5af8fd[_0x5767da], _0x4ae394);
                    if (_0x47eecb)
                        _0x3ea0de['push'](_0x47eecb);
                }
                _0x1e70a3['lastStat'] = _0x3c9a38, _0x1e70a3['_calls'] = (_0x1e70a3['_calls'] || 0x0) + 0x1;
                if (_0x1e70a3['_wantLog']) {
                    _0x1e70a3['_wantLog'] = ![];
                    if (!_0x3c9a38['n'])
                        console['warn']('[가닥\x20선택·조정]\x20⚠\x20조정할\x20가닥\x200\x20—\x20그려지는\x20가닥과\x20선택\x20열쇠가\x20안\x20맞음\x20·\x20선택\x20' + _0x1e70a3['keys']['size'] + '\x20·\x20그려지는\x20' + _0x5af8fd['length']);
                    else
                        console['log']('[가닥\x20선택·조정]\x20계산\x20—\x20조정\x20가닥\x20' + _0x3c9a38['n'] + '/' + _0x5af8fd['length'] + '\x20(길이\x20' + _0x3c9a38['len'] + '\x20·\x20컬\x20' + _0x3c9a38['curl'] + '\x20·\x20숱으로\x20뺌\x20' + _0x3c9a38['cut'] + '\x20·\x20색\x20' + _0x3c9a38['color'] + (_0x3c9a38['fail'] ? '\x20·\x20⚠\x20실패\x20' + _0x3c9a38['fail'] : '') + ')\x20·\x20값\x20' + JSON['stringify'](_0x1e70a3['cur']['p']));
                }
                return _0x3ea0de;
            } catch (_0x2614c3) {
                return _0x3979f1('계산\x20감싸기', _0x2614c3), _0x5af8fd;
            }
        };
    }
    if (typeof adjFilterSig === 'function') {
        var _0x1fb1c0 = adjFilterSig;
        adjFilterSig = function () {
            var _0xbf1603 = _0x1fb1c0['apply'](this, arguments);
            return _0x1e70a3['groups']['length'] || _0x2fb77(_0x1e70a3['cur']['p']) ? _0xbf1603 + '|ss' + _0x198fda() : _0xbf1603;
        };
    }
    function _0x198fda() {
        return _0x1e70a3['groups']['map'](function (_0x3350f4) {
            return _0x3350f4['id'] + ':' + _0x3350f4['v'];
        })['join'](',') + '|' + _0x1e70a3['cur']['id'] + ':' + _0x1e70a3['cur']['v'] + ':' + _0x1e70a3['cur']['keys']['size'];
    }
    var _0x36fa25 = '';
    setInterval(function () {
        try {
            if (_0x2ae3d8() !== 'adjust')
                return;
            var _0x8d07d4 = JSON['stringify'](_0x1e70a3['cur']['p']);
            if (_0x8d07d4 !== _0x36fa25) {
                var _0x2a9c99 = _0x36fa25 === '';
                _0x36fa25 = _0x8d07d4;
                if (_0x2a9c99)
                    return;
                _0x1e70a3['cur']['v']++, _0x1e70a3['ver']++, _0x1ffc04('?', _0x8d07d4, '값\x20살피기');
                if (_0x1e70a3['keys']['size'] || _0x1e70a3['groups']['length'])
                    _0x4bf130();
                _0x5ca6df();
            }
        } catch (_0x3f5d5b) {
            _0x3979f1('값\x20살피기', _0x3f5d5b);
        }
    }, 0x96);
    var _0x369285 = 0x0;
    function _0x4bf130() {
        if (_0x369285)
            return;
        _0x369285 = setTimeout(function () {
            _0x369285 = 0x0;
            try {
                if (typeof ADJUST3D !== 'undefined' && ADJUST3D['on'] && _0x2ae3d8() === 'adjust')
                    ADJUST3D['refresh']();
            } catch (_0x2e4d71) {
                _0x3979f1('3D\x20다시\x20그리기', _0x2e4d71);
            }
            try {
                if (_0x2ae3d8() === 'model3d' && typeof setupModel3DScreen === 'function')
                    setupModel3DScreen();
            } catch (_0x2cc645) {
            }
            _0x1e70a3['_wantLog'] = !![], setTimeout(function () {
                _0x1e70a3['_wantLog'] && (_0x1e70a3['_wantLog'] = ![], console['warn']('[가닥\x20선택·조정]\x20⚠\x203D를\x20다시\x20그리라고\x20했는데\x201.5초\x20안에\x20가닥\x20계산이\x20안\x20불림\x20—\x20조정\x203D(ADJUST3D)가\x20꺼졌거나\x20다른\x20화면'));
            }, 0x5dc);
        }, 0x3c);
    }
    return _0x1e70a3['clearAdjust'] = function () {
        _0x1e70a3['groups']['length'] = 0x0, _0x1e70a3['cur']['p'] = Object['assign']({}, _0x524ef3), _0x1e70a3['cur']['v']++, _0x1e70a3['ver']++, _0x143e0f();
        if (typeof buildGyPanel === 'function' && state['activePanelSection'] === 'sel')
            buildGyPanel();
        _0x4bf130(), _0x5ca6df();
    }, _0x1e70a3['adjustReport'] = function () {
        return [
            '확정\x20묶음\x20' + _0x1e70a3['groups']['length'] + '개:\x20' + _0x1e70a3['groups']['map'](function (_0x3e5229) {
                return _0x3e5229['keys']['size'] + '가닥\x20' + JSON['stringify'](_0x3e5229['p']);
            })['join']('\x20/\x20'),
            '지금\x20묶음:\x20' + _0x1e70a3['cur']['keys']['size'] + '가닥\x20' + JSON['stringify'](_0x1e70a3['cur']['p']) + (_0x2fb77(_0x1e70a3['cur']['p']) ? '' : '\x20(아직\x20안\x20바꿈)'),
            '마지막\x20계산:\x20' + JSON['stringify'](_0x1e70a3['lastStat'] || null),
            _0x1e70a3['err']['length'] ? '⚠\x20오류:\x20' + _0x1e70a3['err']['join']('\x20/\x20') : '오류\x20없음'
        ];
    }, _0x1e70a3['toggle'] = _0x1ff4d6, _0x1e70a3['selectAll'] = _0x7b22a0, _0x1e70a3['undo'] = _0x1ee10c, _0x1e70a3['clear'] = _0x31d9b1, _0x1e70a3['isSelected'] = _0x5a0566, _0x1e70a3['showLegacy'] = _0x4cfe52, _0x1e70a3['setBrush'] = function (_0x437535) {
        _0x1e70a3['brush'] = Math['max'](_0x1e70a3['minBrush'], Math['min'](_0x1e70a3['maxBrush'], _0x437535 | 0x0));
        var _0x1f67d7 = document['getElementById']('ssBrush');
        if (_0x1f67d7)
            _0x1f67d7['value'] = _0x1e70a3['brush'];
        _0x5ca6df();
    }, _0x1e70a3['status'] = function () {
        return {
            'depth': _0x1e70a3['_dbg'] && _0x1e70a3['_dbg']['depth'],
            'center': _0x1e70a3['_dbg'] && _0x1e70a3['_dbg']['center'],
            'err': _0x1e70a3['_depthErr'] || null,
            'occlude': _0x1e70a3['occlude']
        };
    }, _0x1e70a3['selected'] = function () {
        return _0x142ee0(), _0x1e70a3['keys']['size'] ? _0x32574a()['filter'](_0x5a0566) : [];
    }, _0x1e70a3;
}());