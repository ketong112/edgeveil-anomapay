import test from 'node:test';import assert from 'node:assert/strict';import {crc32,bytesToBase64Url,validatePayAddress,canonical,exposureFindings} from '../core.js';
test('pay address checksum',()=>{const b=new Uint8Array(135);b.fill(7);new DataView(b.buffer).setUint32(131,crc32(b.slice(0,131)),false);assert.equal(validatePayAddress(bytesToBase64Url(b)).ok,true);b[0]=8;assert.equal(validatePayAddress(bytesToBase64Url(b)).ok,false)});
test('canonical key order',()=>assert.equal(canonical({b:1,a:2}),'{"a":2,"b":1}'));
test('exposure findings',()=>assert.equal(exposureFindings({balanceBnb:1,nonce:99,isContract:false}).length,5));
