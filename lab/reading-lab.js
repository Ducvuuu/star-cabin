var Ef=Object.create;var Ql=Object.defineProperty;var Mf=Object.getOwnPropertyDescriptor;var Tf=Object.getOwnPropertyNames;var Af=Object.getPrototypeOf,Cf=Object.prototype.hasOwnProperty;var Zi=(s=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(s,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):s)(function(s){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+s+'" is not supported')});var If=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Rf=(s,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of Tf(e))!Cf.call(s,n)&&n!==t&&Ql(s,n,{get:()=>e[n],enumerable:!(i=Mf(e,n))||i.enumerable});return s};var Pf=(s,e,t)=>(t=s!=null?Ef(Af(s)):{},Rf(e||!s||!s.__esModule?Ql(t,"default",{value:s,enumerable:!0}):t,s));var hh=If((uh,gc)=>{(function(s){typeof uh=="object"&&typeof gc<"u"?gc.exports=s():typeof define=="function"&&define.amd?define([],s):(typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:this).JSZip=s()})(function(){return(function s(e,t,i){function n(o,c){if(!t[o]){if(!e[o]){var l=typeof Zi=="function"&&Zi;if(!c&&l)return l(o,!0);if(r)return r(o,!0);var u=new Error("Cannot find module '"+o+"'");throw u.code="MODULE_NOT_FOUND",u}var h=t[o]={exports:{}};e[o][0].call(h.exports,function(f){var d=e[o][1][f];return n(d||f)},h,h.exports,s,e,t,i)}return t[o].exports}for(var r=typeof Zi=="function"&&Zi,a=0;a<i.length;a++)n(i[a]);return n})({1:[function(s,e,t){"use strict";var i=s("./utils"),n=s("./support"),r="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";t.encode=function(a){for(var o,c,l,u,h,f,d,p=[],m=0,v=a.length,y=v,x=i.getTypeOf(a)!=="string";m<a.length;)y=v-m,l=x?(o=a[m++],c=m<v?a[m++]:0,m<v?a[m++]:0):(o=a.charCodeAt(m++),c=m<v?a.charCodeAt(m++):0,m<v?a.charCodeAt(m++):0),u=o>>2,h=(3&o)<<4|c>>4,f=1<y?(15&c)<<2|l>>6:64,d=2<y?63&l:64,p.push(r.charAt(u)+r.charAt(h)+r.charAt(f)+r.charAt(d));return p.join("")},t.decode=function(a){var o,c,l,u,h,f,d=0,p=0,m="data:";if(a.substr(0,m.length)===m)throw new Error("Invalid base64 input, it looks like a data url.");var v,y=3*(a=a.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(a.charAt(a.length-1)===r.charAt(64)&&y--,a.charAt(a.length-2)===r.charAt(64)&&y--,y%1!=0)throw new Error("Invalid base64 input, bad content length.");for(v=n.uint8array?new Uint8Array(0|y):new Array(0|y);d<a.length;)o=r.indexOf(a.charAt(d++))<<2|(u=r.indexOf(a.charAt(d++)))>>4,c=(15&u)<<4|(h=r.indexOf(a.charAt(d++)))>>2,l=(3&h)<<6|(f=r.indexOf(a.charAt(d++))),v[p++]=o,h!==64&&(v[p++]=c),f!==64&&(v[p++]=l);return v}},{"./support":30,"./utils":32}],2:[function(s,e,t){"use strict";var i=s("./external"),n=s("./stream/DataWorker"),r=s("./stream/Crc32Probe"),a=s("./stream/DataLengthProbe");function o(c,l,u,h,f){this.compressedSize=c,this.uncompressedSize=l,this.crc32=u,this.compression=h,this.compressedContent=f}o.prototype={getContentWorker:function(){var c=new n(i.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new a("data_length")),l=this;return c.on("end",function(){if(this.streamInfo.data_length!==l.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),c},getCompressedWorker:function(){return new n(i.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},o.createWorkerFrom=function(c,l,u){return c.pipe(new r).pipe(new a("uncompressedSize")).pipe(l.compressWorker(u)).pipe(new a("compressedSize")).withStreamInfo("compression",l)},e.exports=o},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(s,e,t){"use strict";var i=s("./stream/GenericWorker");t.STORE={magic:"\0\0",compressWorker:function(){return new i("STORE compression")},uncompressWorker:function(){return new i("STORE decompression")}},t.DEFLATE=s("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(s,e,t){"use strict";var i=s("./utils"),n=(function(){for(var r,a=[],o=0;o<256;o++){r=o;for(var c=0;c<8;c++)r=1&r?3988292384^r>>>1:r>>>1;a[o]=r}return a})();e.exports=function(r,a){return r!==void 0&&r.length?i.getTypeOf(r)!=="string"?(function(o,c,l,u){var h=n,f=u+l;o^=-1;for(var d=u;d<f;d++)o=o>>>8^h[255&(o^c[d])];return-1^o})(0|a,r,r.length,0):(function(o,c,l,u){var h=n,f=u+l;o^=-1;for(var d=u;d<f;d++)o=o>>>8^h[255&(o^c.charCodeAt(d))];return-1^o})(0|a,r,r.length,0):0}},{"./utils":32}],5:[function(s,e,t){"use strict";t.base64=!1,t.binary=!1,t.dir=!1,t.createFolders=!0,t.date=null,t.compression=null,t.compressionOptions=null,t.comment=null,t.unixPermissions=null,t.dosPermissions=null},{}],6:[function(s,e,t){"use strict";var i=null;i=typeof Promise<"u"?Promise:s("lie"),e.exports={Promise:i}},{lie:37}],7:[function(s,e,t){"use strict";var i=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",n=s("pako"),r=s("./utils"),a=s("./stream/GenericWorker"),o=i?"uint8array":"array";function c(l,u){a.call(this,"FlateWorker/"+l),this._pako=null,this._pakoAction=l,this._pakoOptions=u,this.meta={}}t.magic="\b\0",r.inherits(c,a),c.prototype.processChunk=function(l){this.meta=l.meta,this._pako===null&&this._createPako(),this._pako.push(r.transformTo(o,l.data),!1)},c.prototype.flush=function(){a.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},c.prototype.cleanUp=function(){a.prototype.cleanUp.call(this),this._pako=null},c.prototype._createPako=function(){this._pako=new n[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var l=this;this._pako.onData=function(u){l.push({data:u,meta:l.meta})}},t.compressWorker=function(l){return new c("Deflate",l)},t.uncompressWorker=function(){return new c("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(s,e,t){"use strict";function i(h,f){var d,p="";for(d=0;d<f;d++)p+=String.fromCharCode(255&h),h>>>=8;return p}function n(h,f,d,p,m,v){var y,x,b=h.file,w=h.compression,T=v!==o.utf8encode,R=r.transformTo("string",v(b.name)),M=r.transformTo("string",o.utf8encode(b.name)),C=b.comment,H=r.transformTo("string",v(C)),S=r.transformTo("string",o.utf8encode(C)),F=M.length!==b.name.length,g=S.length!==C.length,L="",B="",N="",j=b.dir,Y=b.date,re={crc32:0,compressedSize:0,uncompressedSize:0};f&&!d||(re.crc32=h.crc32,re.compressedSize=h.compressedSize,re.uncompressedSize=h.uncompressedSize);var D=0;f&&(D|=8),T||!F&&!g||(D|=2048);var I=0,P=0;j&&(I|=16),m==="UNIX"?(P=798,I|=(function(V,te){var Z=V;return V||(Z=te?16893:33204),(65535&Z)<<16})(b.unixPermissions,j)):(P=20,I|=(function(V){return 63&(V||0)})(b.dosPermissions)),y=Y.getUTCHours(),y<<=6,y|=Y.getUTCMinutes(),y<<=5,y|=Y.getUTCSeconds()/2,x=Y.getUTCFullYear()-1980,x<<=4,x|=Y.getUTCMonth()+1,x<<=5,x|=Y.getUTCDate(),F&&(B=i(1,1)+i(c(R),4)+M,L+="up"+i(B.length,2)+B),g&&(N=i(1,1)+i(c(H),4)+S,L+="uc"+i(N.length,2)+N);var k="";return k+=`
\0`,k+=i(D,2),k+=w.magic,k+=i(y,2),k+=i(x,2),k+=i(re.crc32,4),k+=i(re.compressedSize,4),k+=i(re.uncompressedSize,4),k+=i(R.length,2),k+=i(L.length,2),{fileRecord:l.LOCAL_FILE_HEADER+k+R+L,dirRecord:l.CENTRAL_FILE_HEADER+i(P,2)+k+i(H.length,2)+"\0\0\0\0"+i(I,4)+i(p,4)+R+L+H}}var r=s("../utils"),a=s("../stream/GenericWorker"),o=s("../utf8"),c=s("../crc32"),l=s("../signature");function u(h,f,d,p){a.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=f,this.zipPlatform=d,this.encodeFileName=p,this.streamFiles=h,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}r.inherits(u,a),u.prototype.push=function(h){var f=h.meta.percent||0,d=this.entriesCount,p=this._sources.length;this.accumulate?this.contentBuffer.push(h):(this.bytesWritten+=h.data.length,a.prototype.push.call(this,{data:h.data,meta:{currentFile:this.currentFile,percent:d?(f+100*(d-p-1))/d:100}}))},u.prototype.openedSource=function(h){this.currentSourceOffset=this.bytesWritten,this.currentFile=h.file.name;var f=this.streamFiles&&!h.file.dir;if(f){var d=n(h,f,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:d.fileRecord,meta:{percent:0}})}else this.accumulate=!0},u.prototype.closedSource=function(h){this.accumulate=!1;var f=this.streamFiles&&!h.file.dir,d=n(h,f,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(d.dirRecord),f)this.push({data:(function(p){return l.DATA_DESCRIPTOR+i(p.crc32,4)+i(p.compressedSize,4)+i(p.uncompressedSize,4)})(h),meta:{percent:100}});else for(this.push({data:d.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},u.prototype.flush=function(){for(var h=this.bytesWritten,f=0;f<this.dirRecords.length;f++)this.push({data:this.dirRecords[f],meta:{percent:100}});var d=this.bytesWritten-h,p=(function(m,v,y,x,b){var w=r.transformTo("string",b(x));return l.CENTRAL_DIRECTORY_END+"\0\0\0\0"+i(m,2)+i(m,2)+i(v,4)+i(y,4)+i(w.length,2)+w})(this.dirRecords.length,d,h,this.zipComment,this.encodeFileName);this.push({data:p,meta:{percent:100}})},u.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},u.prototype.registerPrevious=function(h){this._sources.push(h);var f=this;return h.on("data",function(d){f.processChunk(d)}),h.on("end",function(){f.closedSource(f.previous.streamInfo),f._sources.length?f.prepareNextSource():f.end()}),h.on("error",function(d){f.error(d)}),this},u.prototype.resume=function(){return!!a.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},u.prototype.error=function(h){var f=this._sources;if(!a.prototype.error.call(this,h))return!1;for(var d=0;d<f.length;d++)try{f[d].error(h)}catch{}return!0},u.prototype.lock=function(){a.prototype.lock.call(this);for(var h=this._sources,f=0;f<h.length;f++)h[f].lock()},e.exports=u},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(s,e,t){"use strict";var i=s("../compressions"),n=s("./ZipFileWorker");t.generateWorker=function(r,a,o){var c=new n(a.streamFiles,o,a.platform,a.encodeFileName),l=0;try{r.forEach(function(u,h){l++;var f=(function(v,y){var x=v||y,b=i[x];if(!b)throw new Error(x+" is not a valid compression method !");return b})(h.options.compression,a.compression),d=h.options.compressionOptions||a.compressionOptions||{},p=h.dir,m=h.date;h._compressWorker(f,d).withStreamInfo("file",{name:u,dir:p,date:m,comment:h.comment||"",unixPermissions:h.unixPermissions,dosPermissions:h.dosPermissions}).pipe(c)}),c.entriesCount=l}catch(u){c.error(u)}return c}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(s,e,t){"use strict";function i(){if(!(this instanceof i))return new i;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var n=new i;for(var r in this)typeof this[r]!="function"&&(n[r]=this[r]);return n}}(i.prototype=s("./object")).loadAsync=s("./load"),i.support=s("./support"),i.defaults=s("./defaults"),i.version="3.10.2",i.loadAsync=function(n,r){return new i().loadAsync(n,r)},i.external=s("./external"),e.exports=i},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(s,e,t){"use strict";var i=s("./utils"),n=s("./external"),r=s("./utf8"),a=s("./zipEntries"),o=s("./stream/Crc32Probe"),c=s("./nodejsUtils");function l(u){return new n.Promise(function(h,f){var d=u.decompressed.getContentWorker().pipe(new o);d.on("error",function(p){f(p)}).on("end",function(){d.streamInfo.crc32!==u.decompressed.crc32?f(new Error("Corrupted zip : CRC32 mismatch")):h()}).resume()})}e.exports=function(u,h){var f=this;return h=i.extend(h||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:r.utf8decode}),c.isNode&&c.isStream(u)?n.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):i.prepareContent("the loaded zip file",u,!0,h.optimizedBinaryString,h.base64).then(function(d){var p=new a(h);return p.load(d),p}).then(function(d){var p=[n.Promise.resolve(d)],m=d.files;if(h.checkCRC32)for(var v=0;v<m.length;v++)p.push(l(m[v]));return n.Promise.all(p)}).then(function(d){for(var p=d.shift(),m=p.files,v=0;v<m.length;v++){var y=m[v],x=y.fileNameStr,b=i.resolve(y.fileNameStr);f.file(b,y.decompressed,{binary:!0,optimizedBinaryString:!0,date:y.date,dir:y.dir,comment:y.fileCommentStr.length?y.fileCommentStr:null,unixPermissions:y.unixPermissions,dosPermissions:y.dosPermissions,createFolders:h.createFolders}),y.dir||(f.file(b).unsafeOriginalName=x)}return p.zipComment.length&&(f.comment=p.zipComment),f})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(s,e,t){"use strict";var i=s("../utils"),n=s("../stream/GenericWorker");function r(a,o){n.call(this,"Nodejs stream input adapter for "+a),this._upstreamEnded=!1,this._bindStream(o)}i.inherits(r,n),r.prototype._bindStream=function(a){var o=this;(this._stream=a).pause(),a.on("data",function(c){o.push({data:c,meta:{percent:0}})}).on("error",function(c){o.isPaused?this.generatedError=c:o.error(c)}).on("end",function(){o.isPaused?o._upstreamEnded=!0:o.end()})},r.prototype.pause=function(){return!!n.prototype.pause.call(this)&&(this._stream.pause(),!0)},r.prototype.resume=function(){return!!n.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},e.exports=r},{"../stream/GenericWorker":28,"../utils":32}],13:[function(s,e,t){"use strict";var i=s("readable-stream").Readable;function n(r,a,o){i.call(this,a),this._helper=r;var c=this;r.on("data",function(l,u){c.push(l)||c._helper.pause(),o&&o(u)}).on("error",function(l){c.emit("error",l)}).on("end",function(){c.push(null)})}s("../utils").inherits(n,i),n.prototype._read=function(){this._helper.resume()},e.exports=n},{"../utils":32,"readable-stream":16}],14:[function(s,e,t){"use strict";e.exports={isNode:typeof Buffer<"u",newBufferFrom:function(i,n){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(i,n);if(typeof i=="number")throw new Error('The "data" argument must not be a number');return new Buffer(i,n)},allocBuffer:function(i){if(Buffer.alloc)return Buffer.alloc(i);var n=new Buffer(i);return n.fill(0),n},isBuffer:function(i){return Buffer.isBuffer(i)},isStream:function(i){return i&&typeof i.on=="function"&&typeof i.pause=="function"&&typeof i.resume=="function"}}},{}],15:[function(s,e,t){"use strict";function i(b,w,T){var R,M=r.getTypeOf(w),C=r.extend(T||{},c);C.date=C.date||new Date,C.compression!==null&&(C.compression=C.compression.toUpperCase()),typeof C.unixPermissions=="string"&&(C.unixPermissions=parseInt(C.unixPermissions,8)),C.unixPermissions&&16384&C.unixPermissions&&(C.dir=!0),C.dosPermissions&&16&C.dosPermissions&&(C.dir=!0),C.dir&&(b=m(b)),C.createFolders&&(R=p(b))&&v.call(this,R,!0);var H=M==="string"&&C.binary===!1&&C.base64===!1;T&&T.binary!==void 0||(C.binary=!H),(w instanceof l&&w.uncompressedSize===0||C.dir||!w||w.length===0)&&(C.base64=!1,C.binary=!0,w="",C.compression="STORE",M="string");var S=null;S=w instanceof l||w instanceof a?w:f.isNode&&f.isStream(w)?new d(b,w):r.prepareContent(b,w,C.binary,C.optimizedBinaryString,C.base64);var F=new u(b,S,C);this.files[b]=F}var n=s("./utf8"),r=s("./utils"),a=s("./stream/GenericWorker"),o=s("./stream/StreamHelper"),c=s("./defaults"),l=s("./compressedObject"),u=s("./zipObject"),h=s("./generate"),f=s("./nodejsUtils"),d=s("./nodejs/NodejsStreamInputAdapter"),p=function(b){b.slice(-1)==="/"&&(b=b.substring(0,b.length-1));var w=b.lastIndexOf("/");return 0<w?b.substring(0,w):""},m=function(b){return b.slice(-1)!=="/"&&(b+="/"),b},v=function(b,w){return w=w!==void 0?w:c.createFolders,b=m(b),this.files[b]||i.call(this,b,null,{dir:!0,createFolders:w}),this.files[b]};function y(b){return Object.prototype.toString.call(b)==="[object RegExp]"}var x={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(b){var w,T,R;for(w in this.files)R=this.files[w],(T=w.slice(this.root.length,w.length))&&w.slice(0,this.root.length)===this.root&&b(T,R)},filter:function(b){var w=[];return this.forEach(function(T,R){b(T,R)&&w.push(R)}),w},file:function(b,w,T){if(arguments.length!==1)return b=this.root+b,i.call(this,b,w,T),this;if(y(b)){var R=b;return this.filter(function(C,H){return!H.dir&&R.test(C)})}var M=this.files[this.root+b];return M&&!M.dir?M:null},folder:function(b){if(!b)return this;if(y(b))return this.filter(function(M,C){return C.dir&&b.test(M)});var w=this.root+b,T=v.call(this,w),R=this.clone();return R.root=T.name,R},remove:function(b){b=this.root+b;var w=this.files[b];if(w||(b.slice(-1)!=="/"&&(b+="/"),w=this.files[b]),w&&!w.dir)delete this.files[b];else for(var T=this.filter(function(M,C){return C.name.slice(0,b.length)===b}),R=0;R<T.length;R++)delete this.files[T[R].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(b){var w,T={};try{if((T=r.extend(b||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:n.utf8encode})).type=T.type.toLowerCase(),T.compression=T.compression.toUpperCase(),T.type==="binarystring"&&(T.type="string"),!T.type)throw new Error("No output type specified.");r.checkSupport(T.type),T.platform!=="darwin"&&T.platform!=="freebsd"&&T.platform!=="linux"&&T.platform!=="sunos"||(T.platform="UNIX"),T.platform==="win32"&&(T.platform="DOS");var R=T.comment||this.comment||"";w=h.generateWorker(this,T,R)}catch(M){(w=new a("error")).error(M)}return new o(w,T.type||"string",T.mimeType)},generateAsync:function(b,w){return this.generateInternalStream(b).accumulate(w)},generateNodeStream:function(b,w){return(b=b||{}).type||(b.type="nodebuffer"),this.generateInternalStream(b).toNodejsStream(w)}};e.exports=x},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(s,e,t){"use strict";e.exports=s("stream")},{stream:void 0}],17:[function(s,e,t){"use strict";var i=s("./DataReader");function n(r){i.call(this,r);for(var a=0;a<this.data.length;a++)r[a]=255&r[a]}s("../utils").inherits(n,i),n.prototype.byteAt=function(r){return this.data[this.zero+r]},n.prototype.lastIndexOfSignature=function(r){for(var a=r.charCodeAt(0),o=r.charCodeAt(1),c=r.charCodeAt(2),l=r.charCodeAt(3),u=this.length-4;0<=u;--u)if(this.data[u]===a&&this.data[u+1]===o&&this.data[u+2]===c&&this.data[u+3]===l)return u-this.zero;return-1},n.prototype.readAndCheckSignature=function(r){var a=r.charCodeAt(0),o=r.charCodeAt(1),c=r.charCodeAt(2),l=r.charCodeAt(3),u=this.readData(4);return a===u[0]&&o===u[1]&&c===u[2]&&l===u[3]},n.prototype.readData=function(r){if(this.checkOffset(r),r===0)return[];var a=this.data.slice(this.zero+this.index,this.zero+this.index+r);return this.index+=r,a},e.exports=n},{"../utils":32,"./DataReader":18}],18:[function(s,e,t){"use strict";var i=s("../utils");function n(r){this.data=r,this.length=r.length,this.index=0,this.zero=0}n.prototype={checkOffset:function(r){this.checkIndex(this.index+r)},checkIndex:function(r){if(this.length<this.zero+r||r<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+r+"). Corrupted zip ?")},setIndex:function(r){this.checkIndex(r),this.index=r},skip:function(r){this.setIndex(this.index+r)},byteAt:function(){},readInt:function(r){var a,o=0;for(this.checkOffset(r),a=this.index+r-1;a>=this.index;a--)o=(o<<8)+this.byteAt(a);return this.index+=r,o},readString:function(r){return i.transformTo("string",this.readData(r))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var r=this.readInt(4);return new Date(Date.UTC(1980+(r>>25&127),(r>>21&15)-1,r>>16&31,r>>11&31,r>>5&63,(31&r)<<1))}},e.exports=n},{"../utils":32}],19:[function(s,e,t){"use strict";var i=s("./Uint8ArrayReader");function n(r){i.call(this,r)}s("../utils").inherits(n,i),n.prototype.readData=function(r){this.checkOffset(r);var a=this.data.slice(this.zero+this.index,this.zero+this.index+r);return this.index+=r,a},e.exports=n},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(s,e,t){"use strict";var i=s("./DataReader");function n(r){i.call(this,r)}s("../utils").inherits(n,i),n.prototype.byteAt=function(r){return this.data.charCodeAt(this.zero+r)},n.prototype.lastIndexOfSignature=function(r){return this.data.lastIndexOf(r)-this.zero},n.prototype.readAndCheckSignature=function(r){return r===this.readData(4)},n.prototype.readData=function(r){this.checkOffset(r);var a=this.data.slice(this.zero+this.index,this.zero+this.index+r);return this.index+=r,a},e.exports=n},{"../utils":32,"./DataReader":18}],21:[function(s,e,t){"use strict";var i=s("./ArrayReader");function n(r){i.call(this,r)}s("../utils").inherits(n,i),n.prototype.readData=function(r){if(this.checkOffset(r),r===0)return new Uint8Array(0);var a=this.data.subarray(this.zero+this.index,this.zero+this.index+r);return this.index+=r,a},e.exports=n},{"../utils":32,"./ArrayReader":17}],22:[function(s,e,t){"use strict";var i=s("../utils"),n=s("../support"),r=s("./ArrayReader"),a=s("./StringReader"),o=s("./NodeBufferReader"),c=s("./Uint8ArrayReader");e.exports=function(l){var u=i.getTypeOf(l);return i.checkSupport(u),u!=="string"||n.uint8array?u==="nodebuffer"?new o(l):n.uint8array?new c(i.transformTo("uint8array",l)):new r(i.transformTo("array",l)):new a(l)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(s,e,t){"use strict";t.LOCAL_FILE_HEADER="PK",t.CENTRAL_FILE_HEADER="PK",t.CENTRAL_DIRECTORY_END="PK",t.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",t.ZIP64_CENTRAL_DIRECTORY_END="PK",t.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(s,e,t){"use strict";var i=s("./GenericWorker"),n=s("../utils");function r(a){i.call(this,"ConvertWorker to "+a),this.destType=a}n.inherits(r,i),r.prototype.processChunk=function(a){this.push({data:n.transformTo(this.destType,a.data),meta:a.meta})},e.exports=r},{"../utils":32,"./GenericWorker":28}],25:[function(s,e,t){"use strict";var i=s("./GenericWorker"),n=s("../crc32");function r(){i.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}s("../utils").inherits(r,i),r.prototype.processChunk=function(a){this.streamInfo.crc32=n(a.data,this.streamInfo.crc32||0),this.push(a)},e.exports=r},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(s,e,t){"use strict";var i=s("../utils"),n=s("./GenericWorker");function r(a){n.call(this,"DataLengthProbe for "+a),this.propName=a,this.withStreamInfo(a,0)}i.inherits(r,n),r.prototype.processChunk=function(a){if(a){var o=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=o+a.data.length}n.prototype.processChunk.call(this,a)},e.exports=r},{"../utils":32,"./GenericWorker":28}],27:[function(s,e,t){"use strict";var i=s("../utils"),n=s("./GenericWorker");function r(a){n.call(this,"DataWorker");var o=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,a.then(function(c){o.dataIsReady=!0,o.data=c,o.max=c&&c.length||0,o.type=i.getTypeOf(c),o.isPaused||o._tickAndRepeat()},function(c){o.error(c)})}i.inherits(r,n),r.prototype.cleanUp=function(){n.prototype.cleanUp.call(this),this.data=null},r.prototype.resume=function(){return!!n.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,i.delay(this._tickAndRepeat,[],this)),!0)},r.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(i.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},r.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var a=null,o=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":a=this.data.substring(this.index,o);break;case"uint8array":a=this.data.subarray(this.index,o);break;case"array":case"nodebuffer":a=this.data.slice(this.index,o)}return this.index=o,this.push({data:a,meta:{percent:this.max?this.index/this.max*100:0}})},e.exports=r},{"../utils":32,"./GenericWorker":28}],28:[function(s,e,t){"use strict";function i(n){this.name=n||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}i.prototype={push:function(n){this.emit("data",n)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(n){this.emit("error",n)}return!0},error:function(n){return!this.isFinished&&(this.isPaused?this.generatedError=n:(this.isFinished=!0,this.emit("error",n),this.previous&&this.previous.error(n),this.cleanUp()),!0)},on:function(n,r){return this._listeners[n].push(r),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(n,r){if(this._listeners[n])for(var a=0;a<this._listeners[n].length;a++)this._listeners[n][a].call(this,r)},pipe:function(n){return n.registerPrevious(this)},registerPrevious:function(n){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=n.streamInfo,this.mergeStreamInfo(),this.previous=n;var r=this;return n.on("data",function(a){r.processChunk(a)}),n.on("end",function(){r.end()}),n.on("error",function(a){r.error(a)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var n=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),n=!0),this.previous&&this.previous.resume(),!n},flush:function(){},processChunk:function(n){this.push(n)},withStreamInfo:function(n,r){return this.extraStreamInfo[n]=r,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var n in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,n)&&(this.streamInfo[n]=this.extraStreamInfo[n])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var n="Worker "+this.name;return this.previous?this.previous+" -> "+n:n}},e.exports=i},{}],29:[function(s,e,t){"use strict";var i=s("../utils"),n=s("./ConvertWorker"),r=s("./GenericWorker"),a=s("../base64"),o=s("../support"),c=s("../external"),l=null;if(o.nodestream)try{l=s("../nodejs/NodejsStreamOutputAdapter")}catch{}function u(f,d){return new c.Promise(function(p,m){var v=[],y=f._internalType,x=f._outputType,b=f._mimeType;f.on("data",function(w,T){v.push(w),d&&d(T)}).on("error",function(w){v=[],m(w)}).on("end",function(){try{var w=(function(T,R,M){switch(T){case"blob":return i.newBlob(i.transformTo("arraybuffer",R),M);case"base64":return a.encode(R);default:return i.transformTo(T,R)}})(x,(function(T,R){var M,C=0,H=null,S=0;for(M=0;M<R.length;M++)S+=R[M].length;switch(T){case"string":return R.join("");case"array":return Array.prototype.concat.apply([],R);case"uint8array":for(H=new Uint8Array(S),M=0;M<R.length;M++)H.set(R[M],C),C+=R[M].length;return H;case"nodebuffer":return Buffer.concat(R);default:throw new Error("concat : unsupported type '"+T+"'")}})(y,v),b);p(w)}catch(T){m(T)}v=[]}).resume()})}function h(f,d,p){var m=d;switch(d){case"blob":case"arraybuffer":m="uint8array";break;case"base64":m="string"}try{this._internalType=m,this._outputType=d,this._mimeType=p,i.checkSupport(m),this._worker=f.pipe(new n(m)),f.lock()}catch(v){this._worker=new r("error"),this._worker.error(v)}}h.prototype={accumulate:function(f){return u(this,f)},on:function(f,d){var p=this;return f==="data"?this._worker.on(f,function(m){d.call(p,m.data,m.meta)}):this._worker.on(f,function(){i.delay(d,arguments,p)}),this},resume:function(){return i.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(f){if(i.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new l(this,{objectMode:this._outputType!=="nodebuffer"},f)}},e.exports=h},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(s,e,t){"use strict";if(t.base64=!0,t.array=!0,t.string=!0,t.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",t.nodebuffer=typeof Buffer<"u",t.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")t.blob=!1;else{var i=new ArrayBuffer(0);try{t.blob=new Blob([i],{type:"application/zip"}).size===0}catch{try{var n=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);n.append(i),t.blob=n.getBlob("application/zip").size===0}catch{t.blob=!1}}}try{t.nodestream=!!s("readable-stream").Readable}catch{t.nodestream=!1}},{"readable-stream":16}],31:[function(s,e,t){"use strict";for(var i=s("./utils"),n=s("./support"),r=s("./nodejsUtils"),a=s("./stream/GenericWorker"),o=new Array(256),c=0;c<256;c++)o[c]=252<=c?6:248<=c?5:240<=c?4:224<=c?3:192<=c?2:1;o[254]=o[254]=1;function l(){a.call(this,"utf-8 decode"),this.leftOver=null}function u(){a.call(this,"utf-8 encode")}t.utf8encode=function(h){return n.nodebuffer?r.newBufferFrom(h,"utf-8"):(function(f){var d,p,m,v,y,x=f.length,b=0;for(v=0;v<x;v++)(64512&(p=f.charCodeAt(v)))==55296&&v+1<x&&(64512&(m=f.charCodeAt(v+1)))==56320&&(p=65536+(p-55296<<10)+(m-56320),v++),b+=p<128?1:p<2048?2:p<65536?3:4;for(d=n.uint8array?new Uint8Array(b):new Array(b),v=y=0;y<b;v++)(64512&(p=f.charCodeAt(v)))==55296&&v+1<x&&(64512&(m=f.charCodeAt(v+1)))==56320&&(p=65536+(p-55296<<10)+(m-56320),v++),p<128?d[y++]=p:(p<2048?d[y++]=192|p>>>6:(p<65536?d[y++]=224|p>>>12:(d[y++]=240|p>>>18,d[y++]=128|p>>>12&63),d[y++]=128|p>>>6&63),d[y++]=128|63&p);return d})(h)},t.utf8decode=function(h){return n.nodebuffer?i.transformTo("nodebuffer",h).toString("utf-8"):(function(f){var d,p,m,v,y=f.length,x=new Array(2*y);for(d=p=0;d<y;)if((m=f[d++])<128)x[p++]=m;else if(4<(v=o[m]))x[p++]=65533,d+=v-1;else{for(m&=v===2?31:v===3?15:7;1<v&&d<y;)m=m<<6|63&f[d++],v--;1<v?x[p++]=65533:m<65536?x[p++]=m:(m-=65536,x[p++]=55296|m>>10&1023,x[p++]=56320|1023&m)}return x.length!==p&&(x.subarray?x=x.subarray(0,p):x.length=p),i.applyFromCharCode(x)})(h=i.transformTo(n.uint8array?"uint8array":"array",h))},i.inherits(l,a),l.prototype.processChunk=function(h){var f=i.transformTo(n.uint8array?"uint8array":"array",h.data);if(this.leftOver&&this.leftOver.length){if(n.uint8array){var d=f;(f=new Uint8Array(d.length+this.leftOver.length)).set(this.leftOver,0),f.set(d,this.leftOver.length)}else f=this.leftOver.concat(f);this.leftOver=null}var p=(function(v,y){var x;for((y=y||v.length)>v.length&&(y=v.length),x=y-1;0<=x&&(192&v[x])==128;)x--;return x<0||x===0?y:x+o[v[x]]>y?x:y})(f),m=f;p!==f.length&&(n.uint8array?(m=f.subarray(0,p),this.leftOver=f.subarray(p,f.length)):(m=f.slice(0,p),this.leftOver=f.slice(p,f.length))),this.push({data:t.utf8decode(m),meta:h.meta})},l.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:t.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},t.Utf8DecodeWorker=l,i.inherits(u,a),u.prototype.processChunk=function(h){this.push({data:t.utf8encode(h.data),meta:h.meta})},t.Utf8EncodeWorker=u},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(s,e,t){"use strict";var i=s("./support"),n=s("./base64"),r=s("./nodejsUtils"),a=s("./external");function o(d){return d}function c(d,p){for(var m=0;m<d.length;++m)p[m]=255&d.charCodeAt(m);return p}s("setimmediate"),t.newBlob=function(d,p){t.checkSupport("blob");try{return new Blob([d],{type:p})}catch{try{var m=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return m.append(d),m.getBlob(p)}catch{throw new Error("Bug : can't construct the Blob.")}}};var l={stringifyByChunk:function(d,p,m){var v=[],y=0,x=d.length;if(x<=m)return String.fromCharCode.apply(null,d);for(;y<x;)p==="array"||p==="nodebuffer"?v.push(String.fromCharCode.apply(null,d.slice(y,Math.min(y+m,x)))):v.push(String.fromCharCode.apply(null,d.subarray(y,Math.min(y+m,x)))),y+=m;return v.join("")},stringifyByChar:function(d){for(var p="",m=0;m<d.length;m++)p+=String.fromCharCode(d[m]);return p},applyCanBeUsed:{uint8array:(function(){try{return i.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return i.nodebuffer&&String.fromCharCode.apply(null,r.allocBuffer(1)).length===1}catch{return!1}})()}};function u(d){var p=65536,m=t.getTypeOf(d),v=!0;if(m==="uint8array"?v=l.applyCanBeUsed.uint8array:m==="nodebuffer"&&(v=l.applyCanBeUsed.nodebuffer),v)for(;1<p;)try{return l.stringifyByChunk(d,m,p)}catch{p=Math.floor(p/2)}return l.stringifyByChar(d)}function h(d,p){for(var m=0;m<d.length;m++)p[m]=d[m];return p}t.applyFromCharCode=u;var f={};f.string={string:o,array:function(d){return c(d,new Array(d.length))},arraybuffer:function(d){return f.string.uint8array(d).buffer},uint8array:function(d){return c(d,new Uint8Array(d.length))},nodebuffer:function(d){return c(d,r.allocBuffer(d.length))}},f.array={string:u,array:o,arraybuffer:function(d){return new Uint8Array(d).buffer},uint8array:function(d){return new Uint8Array(d)},nodebuffer:function(d){return r.newBufferFrom(d)}},f.arraybuffer={string:function(d){return u(new Uint8Array(d))},array:function(d){return h(new Uint8Array(d),new Array(d.byteLength))},arraybuffer:o,uint8array:function(d){return new Uint8Array(d)},nodebuffer:function(d){return r.newBufferFrom(new Uint8Array(d))}},f.uint8array={string:u,array:function(d){return h(d,new Array(d.length))},arraybuffer:function(d){return d.buffer},uint8array:o,nodebuffer:function(d){return r.newBufferFrom(d)}},f.nodebuffer={string:u,array:function(d){return h(d,new Array(d.length))},arraybuffer:function(d){return f.nodebuffer.uint8array(d).buffer},uint8array:function(d){return h(d,new Uint8Array(d.length))},nodebuffer:o},t.transformTo=function(d,p){if(p=p||"",!d)return p;t.checkSupport(d);var m=t.getTypeOf(p);return f[m][d](p)},t.resolve=function(d){for(var p=d.split("/"),m=[],v=0;v<p.length;v++){var y=p[v];y==="."||y===""&&v!==0&&v!==p.length-1||(y===".."?m.pop():m.push(y))}return m.join("/")},t.getTypeOf=function(d){if(typeof d=="string")return"string";var p=Object.prototype.toString.call(d);return p==="[object Array]"?"array":i.nodebuffer&&r.isBuffer(d)?"nodebuffer":i.uint8array&&p==="[object Uint8Array]"?"uint8array":i.arraybuffer&&p==="[object ArrayBuffer]"?"arraybuffer":void 0},t.checkSupport=function(d){if(!i[d.toLowerCase()])throw new Error(d+" is not supported by this platform")},t.MAX_VALUE_16BITS=65535,t.MAX_VALUE_32BITS=-1,t.pretty=function(d){var p,m,v="";for(m=0;m<(d||"").length;m++)v+="\\x"+((p=d.charCodeAt(m))<16?"0":"")+p.toString(16).toUpperCase();return v},t.delay=function(d,p,m){setImmediate(function(){d.apply(m||null,p||[])})},t.inherits=function(d,p){function m(){}m.prototype=p.prototype,d.prototype=new m},t.extend=function(){var d,p,m={};for(d=0;d<arguments.length;d++)for(p in arguments[d])Object.prototype.hasOwnProperty.call(arguments[d],p)&&m[p]===void 0&&(m[p]=arguments[d][p]);return m},t.prepareContent=function(d,p,m,v,y){return a.Promise.resolve(p).then(function(x){return i.blob&&(x instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(x))!==-1)?Blob.prototype.arrayBuffer!==void 0?x.arrayBuffer():typeof FileReader<"u"?new a.Promise(function(b,w){var T=new FileReader;T.onload=function(R){b(R.target.result)},T.onerror=function(R){w(R.target.error)},T.readAsArrayBuffer(x)}):a.Promise.reject(new Error(d+" is a Blob, but we have no way of reading it.")):x}).then(function(x){var b=t.getTypeOf(x);return b?(b==="arraybuffer"?x=t.transformTo("uint8array",x):b==="string"&&(y?x=n.decode(x):m&&v!==!0&&(x=(function(w){return c(w,i.uint8array?new Uint8Array(w.length):new Array(w.length))})(x))),x):a.Promise.reject(new Error("Can't read the data of '"+d+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(s,e,t){"use strict";var i=s("./reader/readerFor"),n=s("./utils"),r=s("./signature"),a=s("./zipEntry"),o=s("./support");function c(l){this.files=[],this.loadOptions=l}c.prototype={checkSignature:function(l){if(!this.reader.readAndCheckSignature(l)){this.reader.index-=4;var u=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+n.pretty(u)+", expected "+n.pretty(l)+")")}},isSignature:function(l,u){var h=this.reader.index;this.reader.setIndex(l);var f=this.reader.readString(4)===u;return this.reader.setIndex(h),f},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var l=this.reader.readData(this.zipCommentLength),u=o.uint8array?"uint8array":"array",h=n.transformTo(u,l);this.zipComment=this.loadOptions.decodeFileName(h)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var l,u,h,f=this.zip64EndOfCentralSize-44;0<f;)l=this.reader.readInt(2),u=this.reader.readInt(4),h=this.reader.readData(u),this.zip64ExtensibleData[l]={id:l,length:u,value:h}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var l,u;for(l=0;l<this.files.length;l++)u=this.files[l],this.reader.setIndex(u.localHeaderOffset),this.checkSignature(r.LOCAL_FILE_HEADER),u.readLocalPart(this.reader),u.handleUTF8(),u.processAttributes()},readCentralDir:function(){var l;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(r.CENTRAL_FILE_HEADER);)(l=new a({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(l);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var l=this.reader.lastIndexOfSignature(r.CENTRAL_DIRECTORY_END);if(l<0)throw this.isSignature(0,r.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(l);var u=l;if(this.checkSignature(r.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===n.MAX_VALUE_16BITS||this.diskWithCentralDirStart===n.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===n.MAX_VALUE_16BITS||this.centralDirRecords===n.MAX_VALUE_16BITS||this.centralDirSize===n.MAX_VALUE_32BITS||this.centralDirOffset===n.MAX_VALUE_32BITS){if(this.zip64=!0,(l=this.reader.lastIndexOfSignature(r.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(l),this.checkSignature(r.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,r.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(r.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(r.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var h=this.centralDirOffset+this.centralDirSize;this.zip64&&(h+=20,h+=12+this.zip64EndOfCentralSize);var f=u-h;if(0<f)this.isSignature(u,r.CENTRAL_FILE_HEADER)||(this.reader.zero=f);else if(f<0)throw new Error("Corrupted zip: missing "+Math.abs(f)+" bytes.")},prepareReader:function(l){this.reader=i(l)},load:function(l){this.prepareReader(l),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},e.exports=c},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(s,e,t){"use strict";var i=s("./reader/readerFor"),n=s("./utils"),r=s("./compressedObject"),a=s("./crc32"),o=s("./utf8"),c=s("./compressions"),l=s("./support");function u(h,f){this.options=h,this.loadOptions=f}u.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(h){var f,d;if(h.skip(22),this.fileNameLength=h.readInt(2),d=h.readInt(2),this.fileName=h.readData(this.fileNameLength),h.skip(d),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((f=(function(p){for(var m in c)if(Object.prototype.hasOwnProperty.call(c,m)&&c[m].magic===p)return c[m];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+n.pretty(this.compressionMethod)+" unknown (inner file : "+n.transformTo("string",this.fileName)+")");this.decompressed=new r(this.compressedSize,this.uncompressedSize,this.crc32,f,h.readData(this.compressedSize))},readCentralPart:function(h){this.versionMadeBy=h.readInt(2),h.skip(2),this.bitFlag=h.readInt(2),this.compressionMethod=h.readString(2),this.date=h.readDate(),this.crc32=h.readInt(4),this.compressedSize=h.readInt(4),this.uncompressedSize=h.readInt(4);var f=h.readInt(2);if(this.extraFieldsLength=h.readInt(2),this.fileCommentLength=h.readInt(2),this.diskNumberStart=h.readInt(2),this.internalFileAttributes=h.readInt(2),this.externalFileAttributes=h.readInt(4),this.localHeaderOffset=h.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");h.skip(f),this.readExtraFields(h),this.parseZIP64ExtraField(h),this.fileComment=h.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var h=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),h==0&&(this.dosPermissions=63&this.externalFileAttributes),h==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var h=i(this.extraFields[1].value);this.uncompressedSize===n.MAX_VALUE_32BITS&&(this.uncompressedSize=h.readInt(8)),this.compressedSize===n.MAX_VALUE_32BITS&&(this.compressedSize=h.readInt(8)),this.localHeaderOffset===n.MAX_VALUE_32BITS&&(this.localHeaderOffset=h.readInt(8)),this.diskNumberStart===n.MAX_VALUE_32BITS&&(this.diskNumberStart=h.readInt(4))}},readExtraFields:function(h){var f,d,p,m=h.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});h.index+4<m;)f=h.readInt(2),d=h.readInt(2),p=h.readData(d),this.extraFields[f]={id:f,length:d,value:p};h.setIndex(m)},handleUTF8:function(){var h=l.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=o.utf8decode(this.fileName),this.fileCommentStr=o.utf8decode(this.fileComment);else{var f=this.findExtraFieldUnicodePath();if(f!==null)this.fileNameStr=f;else{var d=n.transformTo(h,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(d)}var p=this.findExtraFieldUnicodeComment();if(p!==null)this.fileCommentStr=p;else{var m=n.transformTo(h,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(m)}}},findExtraFieldUnicodePath:function(){var h=this.extraFields[28789];if(h){var f=i(h.value);return f.readInt(1)!==1||a(this.fileName)!==f.readInt(4)?null:o.utf8decode(f.readData(h.length-5))}return null},findExtraFieldUnicodeComment:function(){var h=this.extraFields[25461];if(h){var f=i(h.value);return f.readInt(1)!==1||a(this.fileComment)!==f.readInt(4)?null:o.utf8decode(f.readData(h.length-5))}return null}},e.exports=u},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(s,e,t){"use strict";function i(f,d,p){this.name=f,this.dir=p.dir,this.date=p.date,this.comment=p.comment,this.unixPermissions=p.unixPermissions,this.dosPermissions=p.dosPermissions,this._data=d,this._dataBinary=p.binary,this.options={compression:p.compression,compressionOptions:p.compressionOptions}}var n=s("./stream/StreamHelper"),r=s("./stream/DataWorker"),a=s("./utf8"),o=s("./compressedObject"),c=s("./stream/GenericWorker");i.prototype={internalStream:function(f){var d=null,p="string";try{if(!f)throw new Error("No output type specified.");var m=(p=f.toLowerCase())==="string"||p==="text";p!=="binarystring"&&p!=="text"||(p="string"),d=this._decompressWorker();var v=!this._dataBinary;v&&!m&&(d=d.pipe(new a.Utf8EncodeWorker)),!v&&m&&(d=d.pipe(new a.Utf8DecodeWorker))}catch(y){(d=new c("error")).error(y)}return new n(d,p,"")},async:function(f,d){return this.internalStream(f).accumulate(d)},nodeStream:function(f,d){return this.internalStream(f||"nodebuffer").toNodejsStream(d)},_compressWorker:function(f,d){if(this._data instanceof o&&this._data.compression.magic===f.magic)return this._data.getCompressedWorker();var p=this._decompressWorker();return this._dataBinary||(p=p.pipe(new a.Utf8EncodeWorker)),o.createWorkerFrom(p,f,d)},_decompressWorker:function(){return this._data instanceof o?this._data.getContentWorker():this._data instanceof c?this._data:new r(this._data)}};for(var l=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],u=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},h=0;h<l.length;h++)i.prototype[l[h]]=u;e.exports=i},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(s,e,t){(function(i){"use strict";var n,r,a=i.MutationObserver||i.WebKitMutationObserver;if(a){var o=0,c=new a(f),l=i.document.createTextNode("");c.observe(l,{characterData:!0}),n=function(){l.data=o=++o%2}}else if(i.setImmediate||i.MessageChannel===void 0)n="document"in i&&"onreadystatechange"in i.document.createElement("script")?function(){var d=i.document.createElement("script");d.onreadystatechange=function(){f(),d.onreadystatechange=null,d.parentNode.removeChild(d),d=null},i.document.documentElement.appendChild(d)}:function(){setTimeout(f,0)};else{var u=new i.MessageChannel;u.port1.onmessage=f,n=function(){u.port2.postMessage(0)}}var h=[];function f(){var d,p;r=!0;for(var m=h.length;m;){for(p=h,h=[],d=-1;++d<m;)p[d]();m=h.length}r=!1}e.exports=function(d){h.push(d)!==1||r||n()}}).call(this,typeof global<"u"?global:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(s,e,t){"use strict";var i=s("immediate");function n(){}var r={},a=["REJECTED"],o=["FULFILLED"],c=["PENDING"];function l(m){if(typeof m!="function")throw new TypeError("resolver must be a function");this.state=c,this.queue=[],this.outcome=void 0,m!==n&&d(this,m)}function u(m,v,y){this.promise=m,typeof v=="function"&&(this.onFulfilled=v,this.callFulfilled=this.otherCallFulfilled),typeof y=="function"&&(this.onRejected=y,this.callRejected=this.otherCallRejected)}function h(m,v,y){i(function(){var x;try{x=v(y)}catch(b){return r.reject(m,b)}x===m?r.reject(m,new TypeError("Cannot resolve promise with itself")):r.resolve(m,x)})}function f(m){var v=m&&m.then;if(m&&(typeof m=="object"||typeof m=="function")&&typeof v=="function")return function(){v.apply(m,arguments)}}function d(m,v){var y=!1;function x(T){y||(y=!0,r.reject(m,T))}function b(T){y||(y=!0,r.resolve(m,T))}var w=p(function(){v(b,x)});w.status==="error"&&x(w.value)}function p(m,v){var y={};try{y.value=m(v),y.status="success"}catch(x){y.status="error",y.value=x}return y}(e.exports=l).prototype.finally=function(m){if(typeof m!="function")return this;var v=this.constructor;return this.then(function(y){return v.resolve(m()).then(function(){return y})},function(y){return v.resolve(m()).then(function(){throw y})})},l.prototype.catch=function(m){return this.then(null,m)},l.prototype.then=function(m,v){if(typeof m!="function"&&this.state===o||typeof v!="function"&&this.state===a)return this;var y=new this.constructor(n);return this.state!==c?h(y,this.state===o?m:v,this.outcome):this.queue.push(new u(y,m,v)),y},u.prototype.callFulfilled=function(m){r.resolve(this.promise,m)},u.prototype.otherCallFulfilled=function(m){h(this.promise,this.onFulfilled,m)},u.prototype.callRejected=function(m){r.reject(this.promise,m)},u.prototype.otherCallRejected=function(m){h(this.promise,this.onRejected,m)},r.resolve=function(m,v){var y=p(f,v);if(y.status==="error")return r.reject(m,y.value);var x=y.value;if(x)d(m,x);else{m.state=o,m.outcome=v;for(var b=-1,w=m.queue.length;++b<w;)m.queue[b].callFulfilled(v)}return m},r.reject=function(m,v){m.state=a,m.outcome=v;for(var y=-1,x=m.queue.length;++y<x;)m.queue[y].callRejected(v);return m},l.resolve=function(m){return m instanceof this?m:r.resolve(new this(n),m)},l.reject=function(m){var v=new this(n);return r.reject(v,m)},l.all=function(m){var v=this;if(Object.prototype.toString.call(m)!=="[object Array]")return this.reject(new TypeError("must be an array"));var y=m.length,x=!1;if(!y)return this.resolve([]);for(var b=new Array(y),w=0,T=-1,R=new this(n);++T<y;)M(m[T],T);return R;function M(C,H){v.resolve(C).then(function(S){b[H]=S,++w!==y||x||(x=!0,r.resolve(R,b))},function(S){x||(x=!0,r.reject(R,S))})}},l.race=function(m){var v=this;if(Object.prototype.toString.call(m)!=="[object Array]")return this.reject(new TypeError("must be an array"));var y=m.length,x=!1;if(!y)return this.resolve([]);for(var b=-1,w=new this(n);++b<y;)T=m[b],v.resolve(T).then(function(R){x||(x=!0,r.resolve(w,R))},function(R){x||(x=!0,r.reject(w,R))});var T;return w}},{immediate:36}],38:[function(s,e,t){"use strict";var i={};(0,s("./lib/utils/common").assign)(i,s("./lib/deflate"),s("./lib/inflate"),s("./lib/zlib/constants")),e.exports=i},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(s,e,t){"use strict";var i=s("./zlib/deflate"),n=s("./utils/common"),r=s("./utils/strings"),a=s("./zlib/messages"),o=s("./zlib/zstream"),c=Object.prototype.toString,l=0,u=-1,h=0,f=8;function d(m){if(!(this instanceof d))return new d(m);this.options=n.assign({level:u,method:f,chunkSize:16384,windowBits:15,memLevel:8,strategy:h,to:""},m||{});var v=this.options;v.raw&&0<v.windowBits?v.windowBits=-v.windowBits:v.gzip&&0<v.windowBits&&v.windowBits<16&&(v.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new o,this.strm.avail_out=0;var y=i.deflateInit2(this.strm,v.level,v.method,v.windowBits,v.memLevel,v.strategy);if(y!==l)throw new Error(a[y]);if(v.header&&i.deflateSetHeader(this.strm,v.header),v.dictionary){var x;if(x=typeof v.dictionary=="string"?r.string2buf(v.dictionary):c.call(v.dictionary)==="[object ArrayBuffer]"?new Uint8Array(v.dictionary):v.dictionary,(y=i.deflateSetDictionary(this.strm,x))!==l)throw new Error(a[y]);this._dict_set=!0}}function p(m,v){var y=new d(v);if(y.push(m,!0),y.err)throw y.msg||a[y.err];return y.result}d.prototype.push=function(m,v){var y,x,b=this.strm,w=this.options.chunkSize;if(this.ended)return!1;x=v===~~v?v:v===!0?4:0,typeof m=="string"?b.input=r.string2buf(m):c.call(m)==="[object ArrayBuffer]"?b.input=new Uint8Array(m):b.input=m,b.next_in=0,b.avail_in=b.input.length;do{if(b.avail_out===0&&(b.output=new n.Buf8(w),b.next_out=0,b.avail_out=w),(y=i.deflate(b,x))!==1&&y!==l)return this.onEnd(y),!(this.ended=!0);b.avail_out!==0&&(b.avail_in!==0||x!==4&&x!==2)||(this.options.to==="string"?this.onData(r.buf2binstring(n.shrinkBuf(b.output,b.next_out))):this.onData(n.shrinkBuf(b.output,b.next_out)))}while((0<b.avail_in||b.avail_out===0)&&y!==1);return x===4?(y=i.deflateEnd(this.strm),this.onEnd(y),this.ended=!0,y===l):x!==2||(this.onEnd(l),!(b.avail_out=0))},d.prototype.onData=function(m){this.chunks.push(m)},d.prototype.onEnd=function(m){m===l&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=n.flattenChunks(this.chunks)),this.chunks=[],this.err=m,this.msg=this.strm.msg},t.Deflate=d,t.deflate=p,t.deflateRaw=function(m,v){return(v=v||{}).raw=!0,p(m,v)},t.gzip=function(m,v){return(v=v||{}).gzip=!0,p(m,v)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(s,e,t){"use strict";var i=s("./zlib/inflate"),n=s("./utils/common"),r=s("./utils/strings"),a=s("./zlib/constants"),o=s("./zlib/messages"),c=s("./zlib/zstream"),l=s("./zlib/gzheader"),u=Object.prototype.toString;function h(d){if(!(this instanceof h))return new h(d);this.options=n.assign({chunkSize:16384,windowBits:0,to:""},d||{});var p=this.options;p.raw&&0<=p.windowBits&&p.windowBits<16&&(p.windowBits=-p.windowBits,p.windowBits===0&&(p.windowBits=-15)),!(0<=p.windowBits&&p.windowBits<16)||d&&d.windowBits||(p.windowBits+=32),15<p.windowBits&&p.windowBits<48&&(15&p.windowBits)==0&&(p.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new c,this.strm.avail_out=0;var m=i.inflateInit2(this.strm,p.windowBits);if(m!==a.Z_OK)throw new Error(o[m]);this.header=new l,i.inflateGetHeader(this.strm,this.header)}function f(d,p){var m=new h(p);if(m.push(d,!0),m.err)throw m.msg||o[m.err];return m.result}h.prototype.push=function(d,p){var m,v,y,x,b,w,T=this.strm,R=this.options.chunkSize,M=this.options.dictionary,C=!1;if(this.ended)return!1;v=p===~~p?p:p===!0?a.Z_FINISH:a.Z_NO_FLUSH,typeof d=="string"?T.input=r.binstring2buf(d):u.call(d)==="[object ArrayBuffer]"?T.input=new Uint8Array(d):T.input=d,T.next_in=0,T.avail_in=T.input.length;do{if(T.avail_out===0&&(T.output=new n.Buf8(R),T.next_out=0,T.avail_out=R),(m=i.inflate(T,a.Z_NO_FLUSH))===a.Z_NEED_DICT&&M&&(w=typeof M=="string"?r.string2buf(M):u.call(M)==="[object ArrayBuffer]"?new Uint8Array(M):M,m=i.inflateSetDictionary(this.strm,w)),m===a.Z_BUF_ERROR&&C===!0&&(m=a.Z_OK,C=!1),m!==a.Z_STREAM_END&&m!==a.Z_OK)return this.onEnd(m),!(this.ended=!0);T.next_out&&(T.avail_out!==0&&m!==a.Z_STREAM_END&&(T.avail_in!==0||v!==a.Z_FINISH&&v!==a.Z_SYNC_FLUSH)||(this.options.to==="string"?(y=r.utf8border(T.output,T.next_out),x=T.next_out-y,b=r.buf2string(T.output,y),T.next_out=x,T.avail_out=R-x,x&&n.arraySet(T.output,T.output,y,x,0),this.onData(b)):this.onData(n.shrinkBuf(T.output,T.next_out)))),T.avail_in===0&&T.avail_out===0&&(C=!0)}while((0<T.avail_in||T.avail_out===0)&&m!==a.Z_STREAM_END);return m===a.Z_STREAM_END&&(v=a.Z_FINISH),v===a.Z_FINISH?(m=i.inflateEnd(this.strm),this.onEnd(m),this.ended=!0,m===a.Z_OK):v!==a.Z_SYNC_FLUSH||(this.onEnd(a.Z_OK),!(T.avail_out=0))},h.prototype.onData=function(d){this.chunks.push(d)},h.prototype.onEnd=function(d){d===a.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=n.flattenChunks(this.chunks)),this.chunks=[],this.err=d,this.msg=this.strm.msg},t.Inflate=h,t.inflate=f,t.inflateRaw=function(d,p){return(p=p||{}).raw=!0,f(d,p)},t.ungzip=f},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(s,e,t){"use strict";var i=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";t.assign=function(a){for(var o=Array.prototype.slice.call(arguments,1);o.length;){var c=o.shift();if(c){if(typeof c!="object")throw new TypeError(c+"must be non-object");for(var l in c)c.hasOwnProperty(l)&&(a[l]=c[l])}}return a},t.shrinkBuf=function(a,o){return a.length===o?a:a.subarray?a.subarray(0,o):(a.length=o,a)};var n={arraySet:function(a,o,c,l,u){if(o.subarray&&a.subarray)a.set(o.subarray(c,c+l),u);else for(var h=0;h<l;h++)a[u+h]=o[c+h]},flattenChunks:function(a){var o,c,l,u,h,f;for(o=l=0,c=a.length;o<c;o++)l+=a[o].length;for(f=new Uint8Array(l),o=u=0,c=a.length;o<c;o++)h=a[o],f.set(h,u),u+=h.length;return f}},r={arraySet:function(a,o,c,l,u){for(var h=0;h<l;h++)a[u+h]=o[c+h]},flattenChunks:function(a){return[].concat.apply([],a)}};t.setTyped=function(a){a?(t.Buf8=Uint8Array,t.Buf16=Uint16Array,t.Buf32=Int32Array,t.assign(t,n)):(t.Buf8=Array,t.Buf16=Array,t.Buf32=Array,t.assign(t,r))},t.setTyped(i)},{}],42:[function(s,e,t){"use strict";var i=s("./common"),n=!0,r=!0;try{String.fromCharCode.apply(null,[0])}catch{n=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{r=!1}for(var a=new i.Buf8(256),o=0;o<256;o++)a[o]=252<=o?6:248<=o?5:240<=o?4:224<=o?3:192<=o?2:1;function c(l,u){if(u<65537&&(l.subarray&&r||!l.subarray&&n))return String.fromCharCode.apply(null,i.shrinkBuf(l,u));for(var h="",f=0;f<u;f++)h+=String.fromCharCode(l[f]);return h}a[254]=a[254]=1,t.string2buf=function(l){var u,h,f,d,p,m=l.length,v=0;for(d=0;d<m;d++)(64512&(h=l.charCodeAt(d)))==55296&&d+1<m&&(64512&(f=l.charCodeAt(d+1)))==56320&&(h=65536+(h-55296<<10)+(f-56320),d++),v+=h<128?1:h<2048?2:h<65536?3:4;for(u=new i.Buf8(v),d=p=0;p<v;d++)(64512&(h=l.charCodeAt(d)))==55296&&d+1<m&&(64512&(f=l.charCodeAt(d+1)))==56320&&(h=65536+(h-55296<<10)+(f-56320),d++),h<128?u[p++]=h:(h<2048?u[p++]=192|h>>>6:(h<65536?u[p++]=224|h>>>12:(u[p++]=240|h>>>18,u[p++]=128|h>>>12&63),u[p++]=128|h>>>6&63),u[p++]=128|63&h);return u},t.buf2binstring=function(l){return c(l,l.length)},t.binstring2buf=function(l){for(var u=new i.Buf8(l.length),h=0,f=u.length;h<f;h++)u[h]=l.charCodeAt(h);return u},t.buf2string=function(l,u){var h,f,d,p,m=u||l.length,v=new Array(2*m);for(h=f=0;h<m;)if((d=l[h++])<128)v[f++]=d;else if(4<(p=a[d]))v[f++]=65533,h+=p-1;else{for(d&=p===2?31:p===3?15:7;1<p&&h<m;)d=d<<6|63&l[h++],p--;1<p?v[f++]=65533:d<65536?v[f++]=d:(d-=65536,v[f++]=55296|d>>10&1023,v[f++]=56320|1023&d)}return c(v,f)},t.utf8border=function(l,u){var h;for((u=u||l.length)>l.length&&(u=l.length),h=u-1;0<=h&&(192&l[h])==128;)h--;return h<0||h===0?u:h+a[l[h]]>u?h:u}},{"./common":41}],43:[function(s,e,t){"use strict";e.exports=function(i,n,r,a){for(var o=65535&i|0,c=i>>>16&65535|0,l=0;r!==0;){for(r-=l=2e3<r?2e3:r;c=c+(o=o+n[a++]|0)|0,--l;);o%=65521,c%=65521}return o|c<<16|0}},{}],44:[function(s,e,t){"use strict";e.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(s,e,t){"use strict";var i=(function(){for(var n,r=[],a=0;a<256;a++){n=a;for(var o=0;o<8;o++)n=1&n?3988292384^n>>>1:n>>>1;r[a]=n}return r})();e.exports=function(n,r,a,o){var c=i,l=o+a;n^=-1;for(var u=o;u<l;u++)n=n>>>8^c[255&(n^r[u])];return-1^n}},{}],46:[function(s,e,t){"use strict";var i,n=s("../utils/common"),r=s("./trees"),a=s("./adler32"),o=s("./crc32"),c=s("./messages"),l=0,u=4,h=0,f=-2,d=-1,p=4,m=2,v=8,y=9,x=286,b=30,w=19,T=2*x+1,R=15,M=3,C=258,H=C+M+1,S=42,F=113,g=1,L=2,B=3,N=4;function j(_,K){return _.msg=c[K],K}function Y(_){return(_<<1)-(4<_?9:0)}function re(_){for(var K=_.length;0<=--K;)_[K]=0}function D(_){var K=_.state,q=K.pending;q>_.avail_out&&(q=_.avail_out),q!==0&&(n.arraySet(_.output,K.pending_buf,K.pending_out,q,_.next_out),_.next_out+=q,K.pending_out+=q,_.total_out+=q,_.avail_out-=q,K.pending-=q,K.pending===0&&(K.pending_out=0))}function I(_,K){r._tr_flush_block(_,0<=_.block_start?_.block_start:-1,_.strstart-_.block_start,K),_.block_start=_.strstart,D(_.strm)}function P(_,K){_.pending_buf[_.pending++]=K}function k(_,K){_.pending_buf[_.pending++]=K>>>8&255,_.pending_buf[_.pending++]=255&K}function V(_,K){var q,A,E=_.max_chain_length,U=_.strstart,W=_.prev_length,J=_.nice_match,G=_.strstart>_.w_size-H?_.strstart-(_.w_size-H):0,X=_.window,O=_.w_mask,z=_.prev,ee=_.strstart+C,Q=X[U+W-1],ae=X[U+W];_.prev_length>=_.good_match&&(E>>=2),J>_.lookahead&&(J=_.lookahead);do if(X[(q=K)+W]===ae&&X[q+W-1]===Q&&X[q]===X[U]&&X[++q]===X[U+1]){U+=2,q++;do;while(X[++U]===X[++q]&&X[++U]===X[++q]&&X[++U]===X[++q]&&X[++U]===X[++q]&&X[++U]===X[++q]&&X[++U]===X[++q]&&X[++U]===X[++q]&&X[++U]===X[++q]&&U<ee);if(A=C-(ee-U),U=ee-C,W<A){if(_.match_start=K,J<=(W=A))break;Q=X[U+W-1],ae=X[U+W]}}while((K=z[K&O])>G&&--E!=0);return W<=_.lookahead?W:_.lookahead}function te(_){var K,q,A,E,U,W,J,G,X,O,z=_.w_size;do{if(E=_.window_size-_.lookahead-_.strstart,_.strstart>=z+(z-H)){for(n.arraySet(_.window,_.window,z,z,0),_.match_start-=z,_.strstart-=z,_.block_start-=z,K=q=_.hash_size;A=_.head[--K],_.head[K]=z<=A?A-z:0,--q;);for(K=q=z;A=_.prev[--K],_.prev[K]=z<=A?A-z:0,--q;);E+=z}if(_.strm.avail_in===0)break;if(W=_.strm,J=_.window,G=_.strstart+_.lookahead,X=E,O=void 0,O=W.avail_in,X<O&&(O=X),q=O===0?0:(W.avail_in-=O,n.arraySet(J,W.input,W.next_in,O,G),W.state.wrap===1?W.adler=a(W.adler,J,O,G):W.state.wrap===2&&(W.adler=o(W.adler,J,O,G)),W.next_in+=O,W.total_in+=O,O),_.lookahead+=q,_.lookahead+_.insert>=M)for(U=_.strstart-_.insert,_.ins_h=_.window[U],_.ins_h=(_.ins_h<<_.hash_shift^_.window[U+1])&_.hash_mask;_.insert&&(_.ins_h=(_.ins_h<<_.hash_shift^_.window[U+M-1])&_.hash_mask,_.prev[U&_.w_mask]=_.head[_.ins_h],_.head[_.ins_h]=U,U++,_.insert--,!(_.lookahead+_.insert<M)););}while(_.lookahead<H&&_.strm.avail_in!==0)}function Z(_,K){for(var q,A;;){if(_.lookahead<H){if(te(_),_.lookahead<H&&K===l)return g;if(_.lookahead===0)break}if(q=0,_.lookahead>=M&&(_.ins_h=(_.ins_h<<_.hash_shift^_.window[_.strstart+M-1])&_.hash_mask,q=_.prev[_.strstart&_.w_mask]=_.head[_.ins_h],_.head[_.ins_h]=_.strstart),q!==0&&_.strstart-q<=_.w_size-H&&(_.match_length=V(_,q)),_.match_length>=M)if(A=r._tr_tally(_,_.strstart-_.match_start,_.match_length-M),_.lookahead-=_.match_length,_.match_length<=_.max_lazy_match&&_.lookahead>=M){for(_.match_length--;_.strstart++,_.ins_h=(_.ins_h<<_.hash_shift^_.window[_.strstart+M-1])&_.hash_mask,q=_.prev[_.strstart&_.w_mask]=_.head[_.ins_h],_.head[_.ins_h]=_.strstart,--_.match_length!=0;);_.strstart++}else _.strstart+=_.match_length,_.match_length=0,_.ins_h=_.window[_.strstart],_.ins_h=(_.ins_h<<_.hash_shift^_.window[_.strstart+1])&_.hash_mask;else A=r._tr_tally(_,0,_.window[_.strstart]),_.lookahead--,_.strstart++;if(A&&(I(_,!1),_.strm.avail_out===0))return g}return _.insert=_.strstart<M-1?_.strstart:M-1,K===u?(I(_,!0),_.strm.avail_out===0?B:N):_.last_lit&&(I(_,!1),_.strm.avail_out===0)?g:L}function ne(_,K){for(var q,A,E;;){if(_.lookahead<H){if(te(_),_.lookahead<H&&K===l)return g;if(_.lookahead===0)break}if(q=0,_.lookahead>=M&&(_.ins_h=(_.ins_h<<_.hash_shift^_.window[_.strstart+M-1])&_.hash_mask,q=_.prev[_.strstart&_.w_mask]=_.head[_.ins_h],_.head[_.ins_h]=_.strstart),_.prev_length=_.match_length,_.prev_match=_.match_start,_.match_length=M-1,q!==0&&_.prev_length<_.max_lazy_match&&_.strstart-q<=_.w_size-H&&(_.match_length=V(_,q),_.match_length<=5&&(_.strategy===1||_.match_length===M&&4096<_.strstart-_.match_start)&&(_.match_length=M-1)),_.prev_length>=M&&_.match_length<=_.prev_length){for(E=_.strstart+_.lookahead-M,A=r._tr_tally(_,_.strstart-1-_.prev_match,_.prev_length-M),_.lookahead-=_.prev_length-1,_.prev_length-=2;++_.strstart<=E&&(_.ins_h=(_.ins_h<<_.hash_shift^_.window[_.strstart+M-1])&_.hash_mask,q=_.prev[_.strstart&_.w_mask]=_.head[_.ins_h],_.head[_.ins_h]=_.strstart),--_.prev_length!=0;);if(_.match_available=0,_.match_length=M-1,_.strstart++,A&&(I(_,!1),_.strm.avail_out===0))return g}else if(_.match_available){if((A=r._tr_tally(_,0,_.window[_.strstart-1]))&&I(_,!1),_.strstart++,_.lookahead--,_.strm.avail_out===0)return g}else _.match_available=1,_.strstart++,_.lookahead--}return _.match_available&&(A=r._tr_tally(_,0,_.window[_.strstart-1]),_.match_available=0),_.insert=_.strstart<M-1?_.strstart:M-1,K===u?(I(_,!0),_.strm.avail_out===0?B:N):_.last_lit&&(I(_,!1),_.strm.avail_out===0)?g:L}function $(_,K,q,A,E){this.good_length=_,this.max_lazy=K,this.nice_length=q,this.max_chain=A,this.func=E}function ie(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=v,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new n.Buf16(2*T),this.dyn_dtree=new n.Buf16(2*(2*b+1)),this.bl_tree=new n.Buf16(2*(2*w+1)),re(this.dyn_ltree),re(this.dyn_dtree),re(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new n.Buf16(R+1),this.heap=new n.Buf16(2*x+1),re(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new n.Buf16(2*x+1),re(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function oe(_){var K;return _&&_.state?(_.total_in=_.total_out=0,_.data_type=m,(K=_.state).pending=0,K.pending_out=0,K.wrap<0&&(K.wrap=-K.wrap),K.status=K.wrap?S:F,_.adler=K.wrap===2?0:1,K.last_flush=l,r._tr_init(K),h):j(_,f)}function he(_){var K=oe(_);return K===h&&(function(q){q.window_size=2*q.w_size,re(q.head),q.max_lazy_match=i[q.level].max_lazy,q.good_match=i[q.level].good_length,q.nice_match=i[q.level].nice_length,q.max_chain_length=i[q.level].max_chain,q.strstart=0,q.block_start=0,q.lookahead=0,q.insert=0,q.match_length=q.prev_length=M-1,q.match_available=0,q.ins_h=0})(_.state),K}function ce(_,K,q,A,E,U){if(!_)return f;var W=1;if(K===d&&(K=6),A<0?(W=0,A=-A):15<A&&(W=2,A-=16),E<1||y<E||q!==v||A<8||15<A||K<0||9<K||U<0||p<U)return j(_,f);A===8&&(A=9);var J=new ie;return(_.state=J).strm=_,J.wrap=W,J.gzhead=null,J.w_bits=A,J.w_size=1<<J.w_bits,J.w_mask=J.w_size-1,J.hash_bits=E+7,J.hash_size=1<<J.hash_bits,J.hash_mask=J.hash_size-1,J.hash_shift=~~((J.hash_bits+M-1)/M),J.window=new n.Buf8(2*J.w_size),J.head=new n.Buf16(J.hash_size),J.prev=new n.Buf16(J.w_size),J.lit_bufsize=1<<E+6,J.pending_buf_size=4*J.lit_bufsize,J.pending_buf=new n.Buf8(J.pending_buf_size),J.d_buf=1*J.lit_bufsize,J.l_buf=3*J.lit_bufsize,J.level=K,J.strategy=U,J.method=q,he(_)}i=[new $(0,0,0,0,function(_,K){var q=65535;for(q>_.pending_buf_size-5&&(q=_.pending_buf_size-5);;){if(_.lookahead<=1){if(te(_),_.lookahead===0&&K===l)return g;if(_.lookahead===0)break}_.strstart+=_.lookahead,_.lookahead=0;var A=_.block_start+q;if((_.strstart===0||_.strstart>=A)&&(_.lookahead=_.strstart-A,_.strstart=A,I(_,!1),_.strm.avail_out===0)||_.strstart-_.block_start>=_.w_size-H&&(I(_,!1),_.strm.avail_out===0))return g}return _.insert=0,K===u?(I(_,!0),_.strm.avail_out===0?B:N):(_.strstart>_.block_start&&(I(_,!1),_.strm.avail_out),g)}),new $(4,4,8,4,Z),new $(4,5,16,8,Z),new $(4,6,32,32,Z),new $(4,4,16,16,ne),new $(8,16,32,32,ne),new $(8,16,128,128,ne),new $(8,32,128,256,ne),new $(32,128,258,1024,ne),new $(32,258,258,4096,ne)],t.deflateInit=function(_,K){return ce(_,K,v,15,8,0)},t.deflateInit2=ce,t.deflateReset=he,t.deflateResetKeep=oe,t.deflateSetHeader=function(_,K){return _&&_.state?_.state.wrap!==2?f:(_.state.gzhead=K,h):f},t.deflate=function(_,K){var q,A,E,U;if(!_||!_.state||5<K||K<0)return _?j(_,f):f;if(A=_.state,!_.output||!_.input&&_.avail_in!==0||A.status===666&&K!==u)return j(_,_.avail_out===0?-5:f);if(A.strm=_,q=A.last_flush,A.last_flush=K,A.status===S)if(A.wrap===2)_.adler=0,P(A,31),P(A,139),P(A,8),A.gzhead?(P(A,(A.gzhead.text?1:0)+(A.gzhead.hcrc?2:0)+(A.gzhead.extra?4:0)+(A.gzhead.name?8:0)+(A.gzhead.comment?16:0)),P(A,255&A.gzhead.time),P(A,A.gzhead.time>>8&255),P(A,A.gzhead.time>>16&255),P(A,A.gzhead.time>>24&255),P(A,A.level===9?2:2<=A.strategy||A.level<2?4:0),P(A,255&A.gzhead.os),A.gzhead.extra&&A.gzhead.extra.length&&(P(A,255&A.gzhead.extra.length),P(A,A.gzhead.extra.length>>8&255)),A.gzhead.hcrc&&(_.adler=o(_.adler,A.pending_buf,A.pending,0)),A.gzindex=0,A.status=69):(P(A,0),P(A,0),P(A,0),P(A,0),P(A,0),P(A,A.level===9?2:2<=A.strategy||A.level<2?4:0),P(A,3),A.status=F);else{var W=v+(A.w_bits-8<<4)<<8;W|=(2<=A.strategy||A.level<2?0:A.level<6?1:A.level===6?2:3)<<6,A.strstart!==0&&(W|=32),W+=31-W%31,A.status=F,k(A,W),A.strstart!==0&&(k(A,_.adler>>>16),k(A,65535&_.adler)),_.adler=1}if(A.status===69)if(A.gzhead.extra){for(E=A.pending;A.gzindex<(65535&A.gzhead.extra.length)&&(A.pending!==A.pending_buf_size||(A.gzhead.hcrc&&A.pending>E&&(_.adler=o(_.adler,A.pending_buf,A.pending-E,E)),D(_),E=A.pending,A.pending!==A.pending_buf_size));)P(A,255&A.gzhead.extra[A.gzindex]),A.gzindex++;A.gzhead.hcrc&&A.pending>E&&(_.adler=o(_.adler,A.pending_buf,A.pending-E,E)),A.gzindex===A.gzhead.extra.length&&(A.gzindex=0,A.status=73)}else A.status=73;if(A.status===73)if(A.gzhead.name){E=A.pending;do{if(A.pending===A.pending_buf_size&&(A.gzhead.hcrc&&A.pending>E&&(_.adler=o(_.adler,A.pending_buf,A.pending-E,E)),D(_),E=A.pending,A.pending===A.pending_buf_size)){U=1;break}U=A.gzindex<A.gzhead.name.length?255&A.gzhead.name.charCodeAt(A.gzindex++):0,P(A,U)}while(U!==0);A.gzhead.hcrc&&A.pending>E&&(_.adler=o(_.adler,A.pending_buf,A.pending-E,E)),U===0&&(A.gzindex=0,A.status=91)}else A.status=91;if(A.status===91)if(A.gzhead.comment){E=A.pending;do{if(A.pending===A.pending_buf_size&&(A.gzhead.hcrc&&A.pending>E&&(_.adler=o(_.adler,A.pending_buf,A.pending-E,E)),D(_),E=A.pending,A.pending===A.pending_buf_size)){U=1;break}U=A.gzindex<A.gzhead.comment.length?255&A.gzhead.comment.charCodeAt(A.gzindex++):0,P(A,U)}while(U!==0);A.gzhead.hcrc&&A.pending>E&&(_.adler=o(_.adler,A.pending_buf,A.pending-E,E)),U===0&&(A.status=103)}else A.status=103;if(A.status===103&&(A.gzhead.hcrc?(A.pending+2>A.pending_buf_size&&D(_),A.pending+2<=A.pending_buf_size&&(P(A,255&_.adler),P(A,_.adler>>8&255),_.adler=0,A.status=F)):A.status=F),A.pending!==0){if(D(_),_.avail_out===0)return A.last_flush=-1,h}else if(_.avail_in===0&&Y(K)<=Y(q)&&K!==u)return j(_,-5);if(A.status===666&&_.avail_in!==0)return j(_,-5);if(_.avail_in!==0||A.lookahead!==0||K!==l&&A.status!==666){var J=A.strategy===2?(function(G,X){for(var O;;){if(G.lookahead===0&&(te(G),G.lookahead===0)){if(X===l)return g;break}if(G.match_length=0,O=r._tr_tally(G,0,G.window[G.strstart]),G.lookahead--,G.strstart++,O&&(I(G,!1),G.strm.avail_out===0))return g}return G.insert=0,X===u?(I(G,!0),G.strm.avail_out===0?B:N):G.last_lit&&(I(G,!1),G.strm.avail_out===0)?g:L})(A,K):A.strategy===3?(function(G,X){for(var O,z,ee,Q,ae=G.window;;){if(G.lookahead<=C){if(te(G),G.lookahead<=C&&X===l)return g;if(G.lookahead===0)break}if(G.match_length=0,G.lookahead>=M&&0<G.strstart&&(z=ae[ee=G.strstart-1])===ae[++ee]&&z===ae[++ee]&&z===ae[++ee]){Q=G.strstart+C;do;while(z===ae[++ee]&&z===ae[++ee]&&z===ae[++ee]&&z===ae[++ee]&&z===ae[++ee]&&z===ae[++ee]&&z===ae[++ee]&&z===ae[++ee]&&ee<Q);G.match_length=C-(Q-ee),G.match_length>G.lookahead&&(G.match_length=G.lookahead)}if(G.match_length>=M?(O=r._tr_tally(G,1,G.match_length-M),G.lookahead-=G.match_length,G.strstart+=G.match_length,G.match_length=0):(O=r._tr_tally(G,0,G.window[G.strstart]),G.lookahead--,G.strstart++),O&&(I(G,!1),G.strm.avail_out===0))return g}return G.insert=0,X===u?(I(G,!0),G.strm.avail_out===0?B:N):G.last_lit&&(I(G,!1),G.strm.avail_out===0)?g:L})(A,K):i[A.level].func(A,K);if(J!==B&&J!==N||(A.status=666),J===g||J===B)return _.avail_out===0&&(A.last_flush=-1),h;if(J===L&&(K===1?r._tr_align(A):K!==5&&(r._tr_stored_block(A,0,0,!1),K===3&&(re(A.head),A.lookahead===0&&(A.strstart=0,A.block_start=0,A.insert=0))),D(_),_.avail_out===0))return A.last_flush=-1,h}return K!==u?h:A.wrap<=0?1:(A.wrap===2?(P(A,255&_.adler),P(A,_.adler>>8&255),P(A,_.adler>>16&255),P(A,_.adler>>24&255),P(A,255&_.total_in),P(A,_.total_in>>8&255),P(A,_.total_in>>16&255),P(A,_.total_in>>24&255)):(k(A,_.adler>>>16),k(A,65535&_.adler)),D(_),0<A.wrap&&(A.wrap=-A.wrap),A.pending!==0?h:1)},t.deflateEnd=function(_){var K;return _&&_.state?(K=_.state.status)!==S&&K!==69&&K!==73&&K!==91&&K!==103&&K!==F&&K!==666?j(_,f):(_.state=null,K===F?j(_,-3):h):f},t.deflateSetDictionary=function(_,K){var q,A,E,U,W,J,G,X,O=K.length;if(!_||!_.state||(U=(q=_.state).wrap)===2||U===1&&q.status!==S||q.lookahead)return f;for(U===1&&(_.adler=a(_.adler,K,O,0)),q.wrap=0,O>=q.w_size&&(U===0&&(re(q.head),q.strstart=0,q.block_start=0,q.insert=0),X=new n.Buf8(q.w_size),n.arraySet(X,K,O-q.w_size,q.w_size,0),K=X,O=q.w_size),W=_.avail_in,J=_.next_in,G=_.input,_.avail_in=O,_.next_in=0,_.input=K,te(q);q.lookahead>=M;){for(A=q.strstart,E=q.lookahead-(M-1);q.ins_h=(q.ins_h<<q.hash_shift^q.window[A+M-1])&q.hash_mask,q.prev[A&q.w_mask]=q.head[q.ins_h],q.head[q.ins_h]=A,A++,--E;);q.strstart=A,q.lookahead=M-1,te(q)}return q.strstart+=q.lookahead,q.block_start=q.strstart,q.insert=q.lookahead,q.lookahead=0,q.match_length=q.prev_length=M-1,q.match_available=0,_.next_in=J,_.input=G,_.avail_in=W,q.wrap=U,h},t.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(s,e,t){"use strict";e.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(s,e,t){"use strict";e.exports=function(i,n){var r,a,o,c,l,u,h,f,d,p,m,v,y,x,b,w,T,R,M,C,H,S,F,g,L;r=i.state,a=i.next_in,g=i.input,o=a+(i.avail_in-5),c=i.next_out,L=i.output,l=c-(n-i.avail_out),u=c+(i.avail_out-257),h=r.dmax,f=r.wsize,d=r.whave,p=r.wnext,m=r.window,v=r.hold,y=r.bits,x=r.lencode,b=r.distcode,w=(1<<r.lenbits)-1,T=(1<<r.distbits)-1;e:do{y<15&&(v+=g[a++]<<y,y+=8,v+=g[a++]<<y,y+=8),R=x[v&w];t:for(;;){if(v>>>=M=R>>>24,y-=M,(M=R>>>16&255)===0)L[c++]=65535&R;else{if(!(16&M)){if((64&M)==0){R=x[(65535&R)+(v&(1<<M)-1)];continue t}if(32&M){r.mode=12;break e}i.msg="invalid literal/length code",r.mode=30;break e}C=65535&R,(M&=15)&&(y<M&&(v+=g[a++]<<y,y+=8),C+=v&(1<<M)-1,v>>>=M,y-=M),y<15&&(v+=g[a++]<<y,y+=8,v+=g[a++]<<y,y+=8),R=b[v&T];n:for(;;){if(v>>>=M=R>>>24,y-=M,!(16&(M=R>>>16&255))){if((64&M)==0){R=b[(65535&R)+(v&(1<<M)-1)];continue n}i.msg="invalid distance code",r.mode=30;break e}if(H=65535&R,y<(M&=15)&&(v+=g[a++]<<y,(y+=8)<M&&(v+=g[a++]<<y,y+=8)),h<(H+=v&(1<<M)-1)){i.msg="invalid distance too far back",r.mode=30;break e}if(v>>>=M,y-=M,(M=c-l)<H){if(d<(M=H-M)&&r.sane){i.msg="invalid distance too far back",r.mode=30;break e}if(F=m,(S=0)===p){if(S+=f-M,M<C){for(C-=M;L[c++]=m[S++],--M;);S=c-H,F=L}}else if(p<M){if(S+=f+p-M,(M-=p)<C){for(C-=M;L[c++]=m[S++],--M;);if(S=0,p<C){for(C-=M=p;L[c++]=m[S++],--M;);S=c-H,F=L}}}else if(S+=p-M,M<C){for(C-=M;L[c++]=m[S++],--M;);S=c-H,F=L}for(;2<C;)L[c++]=F[S++],L[c++]=F[S++],L[c++]=F[S++],C-=3;C&&(L[c++]=F[S++],1<C&&(L[c++]=F[S++]))}else{for(S=c-H;L[c++]=L[S++],L[c++]=L[S++],L[c++]=L[S++],2<(C-=3););C&&(L[c++]=L[S++],1<C&&(L[c++]=L[S++]))}break}}break}}while(a<o&&c<u);a-=C=y>>3,v&=(1<<(y-=C<<3))-1,i.next_in=a,i.next_out=c,i.avail_in=a<o?o-a+5:5-(a-o),i.avail_out=c<u?u-c+257:257-(c-u),r.hold=v,r.bits=y}},{}],49:[function(s,e,t){"use strict";var i=s("../utils/common"),n=s("./adler32"),r=s("./crc32"),a=s("./inffast"),o=s("./inftrees"),c=1,l=2,u=0,h=-2,f=1,d=852,p=592;function m(S){return(S>>>24&255)+(S>>>8&65280)+((65280&S)<<8)+((255&S)<<24)}function v(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new i.Buf16(320),this.work=new i.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function y(S){var F;return S&&S.state?(F=S.state,S.total_in=S.total_out=F.total=0,S.msg="",F.wrap&&(S.adler=1&F.wrap),F.mode=f,F.last=0,F.havedict=0,F.dmax=32768,F.head=null,F.hold=0,F.bits=0,F.lencode=F.lendyn=new i.Buf32(d),F.distcode=F.distdyn=new i.Buf32(p),F.sane=1,F.back=-1,u):h}function x(S){var F;return S&&S.state?((F=S.state).wsize=0,F.whave=0,F.wnext=0,y(S)):h}function b(S,F){var g,L;return S&&S.state?(L=S.state,F<0?(g=0,F=-F):(g=1+(F>>4),F<48&&(F&=15)),F&&(F<8||15<F)?h:(L.window!==null&&L.wbits!==F&&(L.window=null),L.wrap=g,L.wbits=F,x(S))):h}function w(S,F){var g,L;return S?(L=new v,(S.state=L).window=null,(g=b(S,F))!==u&&(S.state=null),g):h}var T,R,M=!0;function C(S){if(M){var F;for(T=new i.Buf32(512),R=new i.Buf32(32),F=0;F<144;)S.lens[F++]=8;for(;F<256;)S.lens[F++]=9;for(;F<280;)S.lens[F++]=7;for(;F<288;)S.lens[F++]=8;for(o(c,S.lens,0,288,T,0,S.work,{bits:9}),F=0;F<32;)S.lens[F++]=5;o(l,S.lens,0,32,R,0,S.work,{bits:5}),M=!1}S.lencode=T,S.lenbits=9,S.distcode=R,S.distbits=5}function H(S,F,g,L){var B,N=S.state;return N.window===null&&(N.wsize=1<<N.wbits,N.wnext=0,N.whave=0,N.window=new i.Buf8(N.wsize)),L>=N.wsize?(i.arraySet(N.window,F,g-N.wsize,N.wsize,0),N.wnext=0,N.whave=N.wsize):(L<(B=N.wsize-N.wnext)&&(B=L),i.arraySet(N.window,F,g-L,B,N.wnext),(L-=B)?(i.arraySet(N.window,F,g-L,L,0),N.wnext=L,N.whave=N.wsize):(N.wnext+=B,N.wnext===N.wsize&&(N.wnext=0),N.whave<N.wsize&&(N.whave+=B))),0}t.inflateReset=x,t.inflateReset2=b,t.inflateResetKeep=y,t.inflateInit=function(S){return w(S,15)},t.inflateInit2=w,t.inflate=function(S,F){var g,L,B,N,j,Y,re,D,I,P,k,V,te,Z,ne,$,ie,oe,he,ce,_,K,q,A,E=0,U=new i.Buf8(4),W=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!S||!S.state||!S.output||!S.input&&S.avail_in!==0)return h;(g=S.state).mode===12&&(g.mode=13),j=S.next_out,B=S.output,re=S.avail_out,N=S.next_in,L=S.input,Y=S.avail_in,D=g.hold,I=g.bits,P=Y,k=re,K=u;e:for(;;)switch(g.mode){case f:if(g.wrap===0){g.mode=13;break}for(;I<16;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}if(2&g.wrap&&D===35615){U[g.check=0]=255&D,U[1]=D>>>8&255,g.check=r(g.check,U,2,0),I=D=0,g.mode=2;break}if(g.flags=0,g.head&&(g.head.done=!1),!(1&g.wrap)||(((255&D)<<8)+(D>>8))%31){S.msg="incorrect header check",g.mode=30;break}if((15&D)!=8){S.msg="unknown compression method",g.mode=30;break}if(I-=4,_=8+(15&(D>>>=4)),g.wbits===0)g.wbits=_;else if(_>g.wbits){S.msg="invalid window size",g.mode=30;break}g.dmax=1<<_,S.adler=g.check=1,g.mode=512&D?10:12,I=D=0;break;case 2:for(;I<16;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}if(g.flags=D,(255&g.flags)!=8){S.msg="unknown compression method",g.mode=30;break}if(57344&g.flags){S.msg="unknown header flags set",g.mode=30;break}g.head&&(g.head.text=D>>8&1),512&g.flags&&(U[0]=255&D,U[1]=D>>>8&255,g.check=r(g.check,U,2,0)),I=D=0,g.mode=3;case 3:for(;I<32;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}g.head&&(g.head.time=D),512&g.flags&&(U[0]=255&D,U[1]=D>>>8&255,U[2]=D>>>16&255,U[3]=D>>>24&255,g.check=r(g.check,U,4,0)),I=D=0,g.mode=4;case 4:for(;I<16;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}g.head&&(g.head.xflags=255&D,g.head.os=D>>8),512&g.flags&&(U[0]=255&D,U[1]=D>>>8&255,g.check=r(g.check,U,2,0)),I=D=0,g.mode=5;case 5:if(1024&g.flags){for(;I<16;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}g.length=D,g.head&&(g.head.extra_len=D),512&g.flags&&(U[0]=255&D,U[1]=D>>>8&255,g.check=r(g.check,U,2,0)),I=D=0}else g.head&&(g.head.extra=null);g.mode=6;case 6:if(1024&g.flags&&(Y<(V=g.length)&&(V=Y),V&&(g.head&&(_=g.head.extra_len-g.length,g.head.extra||(g.head.extra=new Array(g.head.extra_len)),i.arraySet(g.head.extra,L,N,V,_)),512&g.flags&&(g.check=r(g.check,L,V,N)),Y-=V,N+=V,g.length-=V),g.length))break e;g.length=0,g.mode=7;case 7:if(2048&g.flags){if(Y===0)break e;for(V=0;_=L[N+V++],g.head&&_&&g.length<65536&&(g.head.name+=String.fromCharCode(_)),_&&V<Y;);if(512&g.flags&&(g.check=r(g.check,L,V,N)),Y-=V,N+=V,_)break e}else g.head&&(g.head.name=null);g.length=0,g.mode=8;case 8:if(4096&g.flags){if(Y===0)break e;for(V=0;_=L[N+V++],g.head&&_&&g.length<65536&&(g.head.comment+=String.fromCharCode(_)),_&&V<Y;);if(512&g.flags&&(g.check=r(g.check,L,V,N)),Y-=V,N+=V,_)break e}else g.head&&(g.head.comment=null);g.mode=9;case 9:if(512&g.flags){for(;I<16;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}if(D!==(65535&g.check)){S.msg="header crc mismatch",g.mode=30;break}I=D=0}g.head&&(g.head.hcrc=g.flags>>9&1,g.head.done=!0),S.adler=g.check=0,g.mode=12;break;case 10:for(;I<32;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}S.adler=g.check=m(D),I=D=0,g.mode=11;case 11:if(g.havedict===0)return S.next_out=j,S.avail_out=re,S.next_in=N,S.avail_in=Y,g.hold=D,g.bits=I,2;S.adler=g.check=1,g.mode=12;case 12:if(F===5||F===6)break e;case 13:if(g.last){D>>>=7&I,I-=7&I,g.mode=27;break}for(;I<3;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}switch(g.last=1&D,I-=1,3&(D>>>=1)){case 0:g.mode=14;break;case 1:if(C(g),g.mode=20,F!==6)break;D>>>=2,I-=2;break e;case 2:g.mode=17;break;case 3:S.msg="invalid block type",g.mode=30}D>>>=2,I-=2;break;case 14:for(D>>>=7&I,I-=7&I;I<32;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}if((65535&D)!=(D>>>16^65535)){S.msg="invalid stored block lengths",g.mode=30;break}if(g.length=65535&D,I=D=0,g.mode=15,F===6)break e;case 15:g.mode=16;case 16:if(V=g.length){if(Y<V&&(V=Y),re<V&&(V=re),V===0)break e;i.arraySet(B,L,N,V,j),Y-=V,N+=V,re-=V,j+=V,g.length-=V;break}g.mode=12;break;case 17:for(;I<14;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}if(g.nlen=257+(31&D),D>>>=5,I-=5,g.ndist=1+(31&D),D>>>=5,I-=5,g.ncode=4+(15&D),D>>>=4,I-=4,286<g.nlen||30<g.ndist){S.msg="too many length or distance symbols",g.mode=30;break}g.have=0,g.mode=18;case 18:for(;g.have<g.ncode;){for(;I<3;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}g.lens[W[g.have++]]=7&D,D>>>=3,I-=3}for(;g.have<19;)g.lens[W[g.have++]]=0;if(g.lencode=g.lendyn,g.lenbits=7,q={bits:g.lenbits},K=o(0,g.lens,0,19,g.lencode,0,g.work,q),g.lenbits=q.bits,K){S.msg="invalid code lengths set",g.mode=30;break}g.have=0,g.mode=19;case 19:for(;g.have<g.nlen+g.ndist;){for(;$=(E=g.lencode[D&(1<<g.lenbits)-1])>>>16&255,ie=65535&E,!((ne=E>>>24)<=I);){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}if(ie<16)D>>>=ne,I-=ne,g.lens[g.have++]=ie;else{if(ie===16){for(A=ne+2;I<A;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}if(D>>>=ne,I-=ne,g.have===0){S.msg="invalid bit length repeat",g.mode=30;break}_=g.lens[g.have-1],V=3+(3&D),D>>>=2,I-=2}else if(ie===17){for(A=ne+3;I<A;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}I-=ne,_=0,V=3+(7&(D>>>=ne)),D>>>=3,I-=3}else{for(A=ne+7;I<A;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}I-=ne,_=0,V=11+(127&(D>>>=ne)),D>>>=7,I-=7}if(g.have+V>g.nlen+g.ndist){S.msg="invalid bit length repeat",g.mode=30;break}for(;V--;)g.lens[g.have++]=_}}if(g.mode===30)break;if(g.lens[256]===0){S.msg="invalid code -- missing end-of-block",g.mode=30;break}if(g.lenbits=9,q={bits:g.lenbits},K=o(c,g.lens,0,g.nlen,g.lencode,0,g.work,q),g.lenbits=q.bits,K){S.msg="invalid literal/lengths set",g.mode=30;break}if(g.distbits=6,g.distcode=g.distdyn,q={bits:g.distbits},K=o(l,g.lens,g.nlen,g.ndist,g.distcode,0,g.work,q),g.distbits=q.bits,K){S.msg="invalid distances set",g.mode=30;break}if(g.mode=20,F===6)break e;case 20:g.mode=21;case 21:if(6<=Y&&258<=re){S.next_out=j,S.avail_out=re,S.next_in=N,S.avail_in=Y,g.hold=D,g.bits=I,a(S,k),j=S.next_out,B=S.output,re=S.avail_out,N=S.next_in,L=S.input,Y=S.avail_in,D=g.hold,I=g.bits,g.mode===12&&(g.back=-1);break}for(g.back=0;$=(E=g.lencode[D&(1<<g.lenbits)-1])>>>16&255,ie=65535&E,!((ne=E>>>24)<=I);){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}if($&&(240&$)==0){for(oe=ne,he=$,ce=ie;$=(E=g.lencode[ce+((D&(1<<oe+he)-1)>>oe)])>>>16&255,ie=65535&E,!(oe+(ne=E>>>24)<=I);){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}D>>>=oe,I-=oe,g.back+=oe}if(D>>>=ne,I-=ne,g.back+=ne,g.length=ie,$===0){g.mode=26;break}if(32&$){g.back=-1,g.mode=12;break}if(64&$){S.msg="invalid literal/length code",g.mode=30;break}g.extra=15&$,g.mode=22;case 22:if(g.extra){for(A=g.extra;I<A;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}g.length+=D&(1<<g.extra)-1,D>>>=g.extra,I-=g.extra,g.back+=g.extra}g.was=g.length,g.mode=23;case 23:for(;$=(E=g.distcode[D&(1<<g.distbits)-1])>>>16&255,ie=65535&E,!((ne=E>>>24)<=I);){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}if((240&$)==0){for(oe=ne,he=$,ce=ie;$=(E=g.distcode[ce+((D&(1<<oe+he)-1)>>oe)])>>>16&255,ie=65535&E,!(oe+(ne=E>>>24)<=I);){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}D>>>=oe,I-=oe,g.back+=oe}if(D>>>=ne,I-=ne,g.back+=ne,64&$){S.msg="invalid distance code",g.mode=30;break}g.offset=ie,g.extra=15&$,g.mode=24;case 24:if(g.extra){for(A=g.extra;I<A;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}g.offset+=D&(1<<g.extra)-1,D>>>=g.extra,I-=g.extra,g.back+=g.extra}if(g.offset>g.dmax){S.msg="invalid distance too far back",g.mode=30;break}g.mode=25;case 25:if(re===0)break e;if(V=k-re,g.offset>V){if((V=g.offset-V)>g.whave&&g.sane){S.msg="invalid distance too far back",g.mode=30;break}te=V>g.wnext?(V-=g.wnext,g.wsize-V):g.wnext-V,V>g.length&&(V=g.length),Z=g.window}else Z=B,te=j-g.offset,V=g.length;for(re<V&&(V=re),re-=V,g.length-=V;B[j++]=Z[te++],--V;);g.length===0&&(g.mode=21);break;case 26:if(re===0)break e;B[j++]=g.length,re--,g.mode=21;break;case 27:if(g.wrap){for(;I<32;){if(Y===0)break e;Y--,D|=L[N++]<<I,I+=8}if(k-=re,S.total_out+=k,g.total+=k,k&&(S.adler=g.check=g.flags?r(g.check,B,k,j-k):n(g.check,B,k,j-k)),k=re,(g.flags?D:m(D))!==g.check){S.msg="incorrect data check",g.mode=30;break}I=D=0}g.mode=28;case 28:if(g.wrap&&g.flags){for(;I<32;){if(Y===0)break e;Y--,D+=L[N++]<<I,I+=8}if(D!==(4294967295&g.total)){S.msg="incorrect length check",g.mode=30;break}I=D=0}g.mode=29;case 29:K=1;break e;case 30:K=-3;break e;case 31:return-4;default:return h}return S.next_out=j,S.avail_out=re,S.next_in=N,S.avail_in=Y,g.hold=D,g.bits=I,(g.wsize||k!==S.avail_out&&g.mode<30&&(g.mode<27||F!==4))&&H(S,S.output,S.next_out,k-S.avail_out)?(g.mode=31,-4):(P-=S.avail_in,k-=S.avail_out,S.total_in+=P,S.total_out+=k,g.total+=k,g.wrap&&k&&(S.adler=g.check=g.flags?r(g.check,B,k,S.next_out-k):n(g.check,B,k,S.next_out-k)),S.data_type=g.bits+(g.last?64:0)+(g.mode===12?128:0)+(g.mode===20||g.mode===15?256:0),(P==0&&k===0||F===4)&&K===u&&(K=-5),K)},t.inflateEnd=function(S){if(!S||!S.state)return h;var F=S.state;return F.window&&(F.window=null),S.state=null,u},t.inflateGetHeader=function(S,F){var g;return S&&S.state?(2&(g=S.state).wrap)==0?h:((g.head=F).done=!1,u):h},t.inflateSetDictionary=function(S,F){var g,L=F.length;return S&&S.state?(g=S.state).wrap!==0&&g.mode!==11?h:g.mode===11&&n(1,F,L,0)!==g.check?-3:H(S,F,L,L)?(g.mode=31,-4):(g.havedict=1,u):h},t.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(s,e,t){"use strict";var i=s("../utils/common"),n=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],r=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],a=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],o=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];e.exports=function(c,l,u,h,f,d,p,m){var v,y,x,b,w,T,R,M,C,H=m.bits,S=0,F=0,g=0,L=0,B=0,N=0,j=0,Y=0,re=0,D=0,I=null,P=0,k=new i.Buf16(16),V=new i.Buf16(16),te=null,Z=0;for(S=0;S<=15;S++)k[S]=0;for(F=0;F<h;F++)k[l[u+F]]++;for(B=H,L=15;1<=L&&k[L]===0;L--);if(L<B&&(B=L),L===0)return f[d++]=20971520,f[d++]=20971520,m.bits=1,0;for(g=1;g<L&&k[g]===0;g++);for(B<g&&(B=g),S=Y=1;S<=15;S++)if(Y<<=1,(Y-=k[S])<0)return-1;if(0<Y&&(c===0||L!==1))return-1;for(V[1]=0,S=1;S<15;S++)V[S+1]=V[S]+k[S];for(F=0;F<h;F++)l[u+F]!==0&&(p[V[l[u+F]]++]=F);if(T=c===0?(I=te=p,19):c===1?(I=n,P-=257,te=r,Z-=257,256):(I=a,te=o,-1),S=g,w=d,j=F=D=0,x=-1,b=(re=1<<(N=B))-1,c===1&&852<re||c===2&&592<re)return 1;for(;;){for(R=S-j,C=p[F]<T?(M=0,p[F]):p[F]>T?(M=te[Z+p[F]],I[P+p[F]]):(M=96,0),v=1<<S-j,g=y=1<<N;f[w+(D>>j)+(y-=v)]=R<<24|M<<16|C|0,y!==0;);for(v=1<<S-1;D&v;)v>>=1;if(v!==0?(D&=v-1,D+=v):D=0,F++,--k[S]==0){if(S===L)break;S=l[u+p[F]]}if(B<S&&(D&b)!==x){for(j===0&&(j=B),w+=g,Y=1<<(N=S-j);N+j<L&&!((Y-=k[N+j])<=0);)N++,Y<<=1;if(re+=1<<N,c===1&&852<re||c===2&&592<re)return 1;f[x=D&b]=B<<24|N<<16|w-d|0}}return D!==0&&(f[w+D]=S-j<<24|64<<16|0),m.bits=B,0}},{"../utils/common":41}],51:[function(s,e,t){"use strict";e.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(s,e,t){"use strict";var i=s("../utils/common"),n=0,r=1;function a(E){for(var U=E.length;0<=--U;)E[U]=0}var o=0,c=29,l=256,u=l+1+c,h=30,f=19,d=2*u+1,p=15,m=16,v=7,y=256,x=16,b=17,w=18,T=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],R=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],M=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],C=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],H=new Array(2*(u+2));a(H);var S=new Array(2*h);a(S);var F=new Array(512);a(F);var g=new Array(256);a(g);var L=new Array(c);a(L);var B,N,j,Y=new Array(h);function re(E,U,W,J,G){this.static_tree=E,this.extra_bits=U,this.extra_base=W,this.elems=J,this.max_length=G,this.has_stree=E&&E.length}function D(E,U){this.dyn_tree=E,this.max_code=0,this.stat_desc=U}function I(E){return E<256?F[E]:F[256+(E>>>7)]}function P(E,U){E.pending_buf[E.pending++]=255&U,E.pending_buf[E.pending++]=U>>>8&255}function k(E,U,W){E.bi_valid>m-W?(E.bi_buf|=U<<E.bi_valid&65535,P(E,E.bi_buf),E.bi_buf=U>>m-E.bi_valid,E.bi_valid+=W-m):(E.bi_buf|=U<<E.bi_valid&65535,E.bi_valid+=W)}function V(E,U,W){k(E,W[2*U],W[2*U+1])}function te(E,U){for(var W=0;W|=1&E,E>>>=1,W<<=1,0<--U;);return W>>>1}function Z(E,U,W){var J,G,X=new Array(p+1),O=0;for(J=1;J<=p;J++)X[J]=O=O+W[J-1]<<1;for(G=0;G<=U;G++){var z=E[2*G+1];z!==0&&(E[2*G]=te(X[z]++,z))}}function ne(E){var U;for(U=0;U<u;U++)E.dyn_ltree[2*U]=0;for(U=0;U<h;U++)E.dyn_dtree[2*U]=0;for(U=0;U<f;U++)E.bl_tree[2*U]=0;E.dyn_ltree[2*y]=1,E.opt_len=E.static_len=0,E.last_lit=E.matches=0}function $(E){8<E.bi_valid?P(E,E.bi_buf):0<E.bi_valid&&(E.pending_buf[E.pending++]=E.bi_buf),E.bi_buf=0,E.bi_valid=0}function ie(E,U,W,J){var G=2*U,X=2*W;return E[G]<E[X]||E[G]===E[X]&&J[U]<=J[W]}function oe(E,U,W){for(var J=E.heap[W],G=W<<1;G<=E.heap_len&&(G<E.heap_len&&ie(U,E.heap[G+1],E.heap[G],E.depth)&&G++,!ie(U,J,E.heap[G],E.depth));)E.heap[W]=E.heap[G],W=G,G<<=1;E.heap[W]=J}function he(E,U,W){var J,G,X,O,z=0;if(E.last_lit!==0)for(;J=E.pending_buf[E.d_buf+2*z]<<8|E.pending_buf[E.d_buf+2*z+1],G=E.pending_buf[E.l_buf+z],z++,J===0?V(E,G,U):(V(E,(X=g[G])+l+1,U),(O=T[X])!==0&&k(E,G-=L[X],O),V(E,X=I(--J),W),(O=R[X])!==0&&k(E,J-=Y[X],O)),z<E.last_lit;);V(E,y,U)}function ce(E,U){var W,J,G,X=U.dyn_tree,O=U.stat_desc.static_tree,z=U.stat_desc.has_stree,ee=U.stat_desc.elems,Q=-1;for(E.heap_len=0,E.heap_max=d,W=0;W<ee;W++)X[2*W]!==0?(E.heap[++E.heap_len]=Q=W,E.depth[W]=0):X[2*W+1]=0;for(;E.heap_len<2;)X[2*(G=E.heap[++E.heap_len]=Q<2?++Q:0)]=1,E.depth[G]=0,E.opt_len--,z&&(E.static_len-=O[2*G+1]);for(U.max_code=Q,W=E.heap_len>>1;1<=W;W--)oe(E,X,W);for(G=ee;W=E.heap[1],E.heap[1]=E.heap[E.heap_len--],oe(E,X,1),J=E.heap[1],E.heap[--E.heap_max]=W,E.heap[--E.heap_max]=J,X[2*G]=X[2*W]+X[2*J],E.depth[G]=(E.depth[W]>=E.depth[J]?E.depth[W]:E.depth[J])+1,X[2*W+1]=X[2*J+1]=G,E.heap[1]=G++,oe(E,X,1),2<=E.heap_len;);E.heap[--E.heap_max]=E.heap[1],(function(ae,le){var ue,_e,Ae,ve,Fe,Be,xe=le.dyn_tree,de=le.max_code,we=le.stat_desc.static_tree,be=le.stat_desc.has_stree,Ie=le.stat_desc.extra_bits,Te=le.stat_desc.extra_base,Ce=le.stat_desc.max_length,Pe=0;for(ve=0;ve<=p;ve++)ae.bl_count[ve]=0;for(xe[2*ae.heap[ae.heap_max]+1]=0,ue=ae.heap_max+1;ue<d;ue++)Ce<(ve=xe[2*xe[2*(_e=ae.heap[ue])+1]+1]+1)&&(ve=Ce,Pe++),xe[2*_e+1]=ve,de<_e||(ae.bl_count[ve]++,Fe=0,Te<=_e&&(Fe=Ie[_e-Te]),Be=xe[2*_e],ae.opt_len+=Be*(ve+Fe),be&&(ae.static_len+=Be*(we[2*_e+1]+Fe)));if(Pe!==0){do{for(ve=Ce-1;ae.bl_count[ve]===0;)ve--;ae.bl_count[ve]--,ae.bl_count[ve+1]+=2,ae.bl_count[Ce]--,Pe-=2}while(0<Pe);for(ve=Ce;ve!==0;ve--)for(_e=ae.bl_count[ve];_e!==0;)de<(Ae=ae.heap[--ue])||(xe[2*Ae+1]!==ve&&(ae.opt_len+=(ve-xe[2*Ae+1])*xe[2*Ae],xe[2*Ae+1]=ve),_e--)}})(E,U),Z(X,Q,E.bl_count)}function _(E,U,W){var J,G,X=-1,O=U[1],z=0,ee=7,Q=4;for(O===0&&(ee=138,Q=3),U[2*(W+1)+1]=65535,J=0;J<=W;J++)G=O,O=U[2*(J+1)+1],++z<ee&&G===O||(z<Q?E.bl_tree[2*G]+=z:G!==0?(G!==X&&E.bl_tree[2*G]++,E.bl_tree[2*x]++):z<=10?E.bl_tree[2*b]++:E.bl_tree[2*w]++,X=G,Q=(z=0)===O?(ee=138,3):G===O?(ee=6,3):(ee=7,4))}function K(E,U,W){var J,G,X=-1,O=U[1],z=0,ee=7,Q=4;for(O===0&&(ee=138,Q=3),J=0;J<=W;J++)if(G=O,O=U[2*(J+1)+1],!(++z<ee&&G===O)){if(z<Q)for(;V(E,G,E.bl_tree),--z!=0;);else G!==0?(G!==X&&(V(E,G,E.bl_tree),z--),V(E,x,E.bl_tree),k(E,z-3,2)):z<=10?(V(E,b,E.bl_tree),k(E,z-3,3)):(V(E,w,E.bl_tree),k(E,z-11,7));X=G,Q=(z=0)===O?(ee=138,3):G===O?(ee=6,3):(ee=7,4)}}a(Y);var q=!1;function A(E,U,W,J){k(E,(o<<1)+(J?1:0),3),(function(G,X,O,z){$(G),z&&(P(G,O),P(G,~O)),i.arraySet(G.pending_buf,G.window,X,O,G.pending),G.pending+=O})(E,U,W,!0)}t._tr_init=function(E){q||((function(){var U,W,J,G,X,O=new Array(p+1);for(G=J=0;G<c-1;G++)for(L[G]=J,U=0;U<1<<T[G];U++)g[J++]=G;for(g[J-1]=G,G=X=0;G<16;G++)for(Y[G]=X,U=0;U<1<<R[G];U++)F[X++]=G;for(X>>=7;G<h;G++)for(Y[G]=X<<7,U=0;U<1<<R[G]-7;U++)F[256+X++]=G;for(W=0;W<=p;W++)O[W]=0;for(U=0;U<=143;)H[2*U+1]=8,U++,O[8]++;for(;U<=255;)H[2*U+1]=9,U++,O[9]++;for(;U<=279;)H[2*U+1]=7,U++,O[7]++;for(;U<=287;)H[2*U+1]=8,U++,O[8]++;for(Z(H,u+1,O),U=0;U<h;U++)S[2*U+1]=5,S[2*U]=te(U,5);B=new re(H,T,l+1,u,p),N=new re(S,R,0,h,p),j=new re(new Array(0),M,0,f,v)})(),q=!0),E.l_desc=new D(E.dyn_ltree,B),E.d_desc=new D(E.dyn_dtree,N),E.bl_desc=new D(E.bl_tree,j),E.bi_buf=0,E.bi_valid=0,ne(E)},t._tr_stored_block=A,t._tr_flush_block=function(E,U,W,J){var G,X,O=0;0<E.level?(E.strm.data_type===2&&(E.strm.data_type=(function(z){var ee,Q=4093624447;for(ee=0;ee<=31;ee++,Q>>>=1)if(1&Q&&z.dyn_ltree[2*ee]!==0)return n;if(z.dyn_ltree[18]!==0||z.dyn_ltree[20]!==0||z.dyn_ltree[26]!==0)return r;for(ee=32;ee<l;ee++)if(z.dyn_ltree[2*ee]!==0)return r;return n})(E)),ce(E,E.l_desc),ce(E,E.d_desc),O=(function(z){var ee;for(_(z,z.dyn_ltree,z.l_desc.max_code),_(z,z.dyn_dtree,z.d_desc.max_code),ce(z,z.bl_desc),ee=f-1;3<=ee&&z.bl_tree[2*C[ee]+1]===0;ee--);return z.opt_len+=3*(ee+1)+5+5+4,ee})(E),G=E.opt_len+3+7>>>3,(X=E.static_len+3+7>>>3)<=G&&(G=X)):G=X=W+5,W+4<=G&&U!==-1?A(E,U,W,J):E.strategy===4||X===G?(k(E,2+(J?1:0),3),he(E,H,S)):(k(E,4+(J?1:0),3),(function(z,ee,Q,ae){var le;for(k(z,ee-257,5),k(z,Q-1,5),k(z,ae-4,4),le=0;le<ae;le++)k(z,z.bl_tree[2*C[le]+1],3);K(z,z.dyn_ltree,ee-1),K(z,z.dyn_dtree,Q-1)})(E,E.l_desc.max_code+1,E.d_desc.max_code+1,O+1),he(E,E.dyn_ltree,E.dyn_dtree)),ne(E),J&&$(E)},t._tr_tally=function(E,U,W){return E.pending_buf[E.d_buf+2*E.last_lit]=U>>>8&255,E.pending_buf[E.d_buf+2*E.last_lit+1]=255&U,E.pending_buf[E.l_buf+E.last_lit]=255&W,E.last_lit++,U===0?E.dyn_ltree[2*W]++:(E.matches++,U--,E.dyn_ltree[2*(g[W]+l+1)]++,E.dyn_dtree[2*I(U)]++),E.last_lit===E.lit_bufsize-1},t._tr_align=function(E){k(E,2,3),V(E,y,H),(function(U){U.bi_valid===16?(P(U,U.bi_buf),U.bi_buf=0,U.bi_valid=0):8<=U.bi_valid&&(U.pending_buf[U.pending++]=255&U.bi_buf,U.bi_buf>>=8,U.bi_valid-=8)})(E)}},{"../utils/common":41}],53:[function(s,e,t){"use strict";e.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(s,e,t){(function(i){(function(n,r){"use strict";if(!n.setImmediate){var a,o,c,l,u=1,h={},f=!1,d=n.document,p=Object.getPrototypeOf&&Object.getPrototypeOf(n);p=p&&p.setTimeout?p:n,a={}.toString.call(n.process)==="[object process]"?function(x){process.nextTick(function(){v(x)})}:(function(){if(n.postMessage&&!n.importScripts){var x=!0,b=n.onmessage;return n.onmessage=function(){x=!1},n.postMessage("","*"),n.onmessage=b,x}})()?(l="setImmediate$"+Math.random()+"$",n.addEventListener?n.addEventListener("message",y,!1):n.attachEvent("onmessage",y),function(x){n.postMessage(l+x,"*")}):n.MessageChannel?((c=new MessageChannel).port1.onmessage=function(x){v(x.data)},function(x){c.port2.postMessage(x)}):d&&"onreadystatechange"in d.createElement("script")?(o=d.documentElement,function(x){var b=d.createElement("script");b.onreadystatechange=function(){v(x),b.onreadystatechange=null,o.removeChild(b),b=null},o.appendChild(b)}):function(x){setTimeout(v,0,x)},p.setImmediate=function(x){typeof x!="function"&&(x=new Function(""+x));for(var b=new Array(arguments.length-1),w=0;w<b.length;w++)b[w]=arguments[w+1];var T={callback:x,args:b};return h[u]=T,a(u),u++},p.clearImmediate=m}function m(x){delete h[x]}function v(x){if(f)setTimeout(v,0,x);else{var b=h[x];if(b){f=!0;try{(function(w){var T=w.callback,R=w.args;switch(R.length){case 0:T();break;case 1:T(R[0]);break;case 2:T(R[0],R[1]);break;case 3:T(R[0],R[1],R[2]);break;default:T.apply(r,R)}})(b)}finally{m(x),f=!1}}}}function y(x){x.source===n&&typeof x.data=="string"&&x.data.indexOf(l)===0&&v(+x.data.slice(l.length))}})(typeof self>"u"?i===void 0?this:i:self)}).call(this,typeof global<"u"?global:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})});var vu=1;var yu=3,Uo=0,xu=1,Ns=2;var bu=1;var Su=100;var wu=204,Eu=205;var go=0,_o=1,vo=2,ps=3,yo=4,xo=5,bo=6,So=7,Oo=0,Mu=1,Tu=2;var ko=1,Fo=2,Bo=3,zo=4,Vo=5,Go=6,Ho=7;var Wo=300,Au=301,Xo=302;var Cu=306,wo=1e3,er=1001,Eo=1002;var dr=1006;var Iu=1008;var Ru=1009;var qo=1015;var Yo=1023;var ir=2300,ms=2301,hs=2302,Mo=2303,To=2400,Ao=2401,Co=2402;var Pu=3200,jo=3201;var Du=0;var Zo="",vt="srgb",Io="srgb-linear",Ro="linear",ds="srgb";var fs=7680;var Lu=519;var Nu=35044;var tr=2e3,Po=2001;function Df(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Lf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Do(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var eu={},gs=null;function Uu(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ze(...s){s=Uu(s);let e="THREE."+s.shift();if(gs)gs("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function He(...s){s=Uu(s);let e="THREE."+s.shift();if(gs)gs("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Mi(...s){let e=s.join(" ");e in eu||(eu[e]=!0,Ze(...s))}var Nf={[go]:_o,[vo]:bo,[yo]:So,[ps]:xo,[_o]:go,[bo]:vo,[So]:yo,[xo]:ps},Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},at=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tu=1234567,Ou=Math.PI/180,Jo=180/Math.PI;function Ai(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(at[s&255]+at[s>>8&255]+at[s>>16&255]+at[s>>24&255]+"-"+at[e&255]+at[e>>8&255]+"-"+at[e>>16&15|64]+at[e>>24&255]+"-"+at[t&63|128]+at[t>>8&255]+"-"+at[t>>16&255]+at[t>>24&255]+at[i&255]+at[i>>8&255]+at[i>>16&255]+at[i>>24&255]).toLowerCase()}function Me(s,e,t){return Math.max(e,Math.min(t,s))}function Ko(s,e){return(s%e+e)%e}function Uf(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function Of(s,e,t){return s!==e?(t-s)/(e-s):0}function nr(s,e,t){return(1-t)*s+t*e}function kf(s,e,t,i){return nr(s,e,1-Math.exp(-t*i))}function Ff(s,e=1){return e-Math.abs(Ko(s,e*2)-e)}function Bf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function zf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Vf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Gf(s,e){return s+Math.random()*(e-s)}function Hf(s){return s*(.5-Math.random())}function Wf(s){s!==void 0&&(tu=s);let e=tu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xf(s){return s*Ou}function qf(s){return s*Jo}function Yf(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function jf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Zf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Jf(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(n){case"XYX":s.set(o*u,c*h,c*f,o*l);break;case"YZY":s.set(c*f,o*u,c*h,o*l);break;case"ZXZ":s.set(c*h,c*f,o*u,o*l);break;case"XZX":s.set(o*u,c*p,c*d,o*l);break;case"YXY":s.set(c*d,o*u,c*p,o*l);break;case"ZYZ":s.set(c*p,c*d,o*u,o*l);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Ei(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var $o={DEG2RAD:Ou,RAD2DEG:Jo,generateUUID:Ai,clamp:Me,euclideanModulo:Ko,mapLinear:Uf,inverseLerp:Of,lerp:nr,damp:kf,pingpong:Ff,smoothstep:Bf,smootherstep:zf,randInt:Vf,randFloat:Gf,randFloatSpread:Hf,seededRandom:Wf,degToRad:Xf,radToDeg:qf,isPowerOfTwo:Yf,ceilPowerOfTwo:jf,floorPowerOfTwo:Zf,setQuaternionFromProperEuler:Jf,normalize:pt,denormalize:Ei},ke=class s{static{s.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Me(this.x,e.x,t.x),this.y=Me(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Me(this.x,e,t),this.y=Me(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Me(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let c=i[n+0],l=i[n+1],u=i[n+2],h=i[n+3],f=r[a+0],d=r[a+1],p=r[a+2],m=r[a+3];if(h!==m||c!==f||l!==d||u!==p){let v=c*f+l*d+u*p+h*m;v<0&&(f=-f,d=-d,p=-p,m=-m,v=-v);let y=1-o;if(v<.9995){let x=Math.acos(v),b=Math.sin(x);y=Math.sin(y*x)/b,o=Math.sin(o*x)/b,c=c*y+f*o,l=l*y+d*o,u=u*y+p*o,h=h*y+m*o}else{c=c*y+f*o,l=l*y+d*o,u=u*y+p*o,h=h*y+m*o;let x=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=x,l*=x,u*=x,h*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],u=i[n+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-o*d,e[t+2]=l*p+u*d+o*f-c*h,e[t+3]=u*p-o*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(n/2),h=o(r/2),f=c(i/2),d=c(n/2),p=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-n)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-l)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-n)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Me(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+n*l-r*c,this._y=n*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-n*o,this._w=a*u-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},se=class s{static{s.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),u=2*(o*t-r*n),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=n+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Me(this.x,e.x,t.x),this.y=Me(this.y,e.y,t.y),this.z=Me(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Me(this.x,e,t),this.y=Me(this.y,e,t),this.z=Me(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Za.copy(this).projectOnVector(e),this.sub(Za)}reflect(e){return this.sub(Za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Me(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Za=new se,nu=new mt,ye=class s{static{s.prototype.isMatrix3=!0}constructor(e,t,i,n,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l)}set(e,t,i,n,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=n,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],m=n[0],v=n[3],y=n[6],x=n[1],b=n[4],w=n[7],T=n[2],R=n[5],M=n[8];return r[0]=a*m+o*x+c*T,r[3]=a*v+o*b+c*R,r[6]=a*y+o*w+c*M,r[1]=l*m+u*x+h*T,r[4]=l*v+u*b+h*R,r[7]=l*y+u*w+h*M,r[2]=f*m+d*x+p*T,r[5]=f*v+d*b+p*R,r[8]=f*y+d*w+p*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+n*r*l-n*a*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,p=t*h+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=h*m,e[1]=(n*l-u*i)*m,e[2]=(o*i-n*a)*m,e[3]=f*m,e[4]=(u*t-n*c)*m,e[5]=(n*r-o*t)*m,e[6]=d*m,e[7]=(i*c-l*t)*m,e[8]=(a*t-i*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ja.makeScale(e,t)),this}rotate(e){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ja.makeRotation(-e)),this}translate(e,t){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ja=new ye,iu=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kf(){let s={enabled:!0,workingColorSpace:Io,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ds&&(n.r=cn(n.r),n.g=cn(n.g),n.b=cn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ds&&(n.r=Ti(n.r),n.g=Ti(n.g),n.b=Ti(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Zo?Ro:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return Mi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return Mi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Io]:{primaries:e,whitePoint:i,transfer:Ro,toXYZ:iu,fromXYZ:ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:i,transfer:ds,toXYZ:iu,fromXYZ:ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),s}var wt=Kf();function cn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ti(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var fi,_s=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fi===void 0&&(fi=Do("canvas")),fi.width=e.width,fi.height=e.height;let n=fi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=fi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Do("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=cn(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cn(t[i]/255)*255):t[i]=cn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$f=0,vs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ka(n[a].image)):r.push(Ka(n[a]))}else r=Ka(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ka(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_s.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Qf=0,$a=new se,ln=class s extends Cn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=er,n=er,r=dr,a=Iu,o=Yo,c=Ru,l=s.DEFAULT_ANISOTROPY,u=Zo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Ai(),this.name="",this.source=new vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize($a).x}get height(){return this.source.getSize($a).y}get depth(){return this.source.getSize($a).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wo:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case Eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wo:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case Eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Wo;ln.DEFAULT_ANISOTROPY=1;var un=class s{static{s.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],m=c[2],v=c[6],y=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-m)<.01&&Math.abs(p-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+m)<.1&&Math.abs(p+v)<.1&&Math.abs(l+d+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,w=(d+1)/2,T=(y+1)/2,R=(u+f)/4,M=(h+m)/4,C=(p+v)/4;return b>w&&b>T?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=R/i,r=M/i):w>T?w<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(w),i=R/n,r=C/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=M/r,n=C/r),this.set(i,n,r,t),this}let x=Math.sqrt((v-p)*(v-p)+(h-m)*(h-m)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(v-p)/x,this.y=(h-m)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Me(this.x,e.x,t.x),this.y=Me(this.y,e.y,t.y),this.z=Me(this.z,e.z,t.z),this.w=Me(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Me(this.x,e,t),this.y=Me(this.y,e,t),this.z=Me(this.z,e,t),this.w=Me(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var ct=class s{static{s.prototype.isMatrix4=!0}constructor(e,t,i,n,r,a,o,c,l,u,h,f,d,p,m,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l,u,h,f,d,p,m,v)}set(e,t,i,n,r,a,o,c,l,u,h,f,d,p,m,v){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=n,y[1]=r,y[5]=a,y[9]=o,y[13]=c,y[2]=l,y[6]=u,y[10]=h,y[14]=f,y[3]=d,y[7]=p,y[11]=m,y[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/pi.setFromMatrixColumn(e,0).length(),r=1/pi.setFromMatrixColumn(e,1).length(),a=1/pi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,p=o*u,m=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-m*l,t[9]=-o*c,t[2]=m-f*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,p=l*u,m=l*h;t[0]=f+m*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=m+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,p=l*u,m=l*h;t[0]=f-m*o,t[4]=-a*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=m-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,d=a*h,p=o*u,m=o*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+m,t[1]=c*h,t[5]=m*l+f,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,p=o*c,m=o*l;t[0]=c*u,t[4]=m-f*h,t[8]=p*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-m*h}else if(e.order==="XZY"){let f=a*c,d=a*l,p=o*c,m=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+m,t[5]=a*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*u,t[10]=m*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ep,e,tp)}lookAt(e,t,i){let n=this.elements;return bt.subVectors(e,t),bt.lengthSq()===0&&(bt.z=1),bt.normalize(),wn.crossVectors(i,bt),wn.lengthSq()===0&&(Math.abs(i.z)===1?bt.x+=1e-4:bt.z+=1e-4,bt.normalize(),wn.crossVectors(i,bt)),wn.normalize(),Zr.crossVectors(bt,wn),n[0]=wn.x,n[4]=Zr.x,n[8]=bt.x,n[1]=wn.y,n[5]=Zr.y,n[9]=bt.y,n[2]=wn.z,n[6]=Zr.z,n[10]=bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],m=i[6],v=i[10],y=i[14],x=i[3],b=i[7],w=i[11],T=i[15],R=n[0],M=n[4],C=n[8],H=n[12],S=n[1],F=n[5],g=n[9],L=n[13],B=n[2],N=n[6],j=n[10],Y=n[14],re=n[3],D=n[7],I=n[11],P=n[15];return r[0]=a*R+o*S+c*B+l*re,r[4]=a*M+o*F+c*N+l*D,r[8]=a*C+o*g+c*j+l*I,r[12]=a*H+o*L+c*Y+l*P,r[1]=u*R+h*S+f*B+d*re,r[5]=u*M+h*F+f*N+d*D,r[9]=u*C+h*g+f*j+d*I,r[13]=u*H+h*L+f*Y+d*P,r[2]=p*R+m*S+v*B+y*re,r[6]=p*M+m*F+v*N+y*D,r[10]=p*C+m*g+v*j+y*I,r[14]=p*H+m*L+v*Y+y*P,r[3]=x*R+b*S+w*B+T*re,r[7]=x*M+b*F+w*N+T*D,r[11]=x*C+b*g+w*j+T*I,r[15]=x*H+b*L+w*Y+T*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],m=e[7],v=e[11],y=e[15],x=c*d-l*f,b=o*d-l*h,w=o*f-c*h,T=a*d-l*u,R=a*f-c*u,M=a*h-o*u;return t*(m*x-v*b+y*w)-i*(p*x-v*T+y*R)+n*(p*b-m*T+y*M)-r*(p*w-m*R+v*M)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+n*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],m=e[13],v=e[14],y=e[15],x=t*o-i*a,b=t*c-n*a,w=t*l-r*a,T=i*c-n*o,R=i*l-r*o,M=n*l-r*c,C=u*m-h*p,H=u*v-f*p,S=u*y-d*p,F=h*v-f*m,g=h*y-d*m,L=f*y-d*v,B=x*L-b*g+w*F+T*S-R*H+M*C;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/B;return e[0]=(o*L-c*g+l*F)*N,e[1]=(n*g-i*L-r*F)*N,e[2]=(m*M-v*R+y*T)*N,e[3]=(f*R-h*M-d*T)*N,e[4]=(c*S-a*L-l*H)*N,e[5]=(t*L-n*S+r*H)*N,e[6]=(v*w-p*M-y*b)*N,e[7]=(u*M-f*w+d*b)*N,e[8]=(a*g-o*S+l*C)*N,e[9]=(i*S-t*g-r*C)*N,e[10]=(p*R-m*w+y*x)*N,e[11]=(h*w-u*R-d*x)*N,e[12]=(o*H-a*F-c*C)*N,e[13]=(t*F-i*H+n*C)*N,e[14]=(m*b-p*T-v*x)*N,e[15]=(u*T-h*b+f*x)*N,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,u*o+i,u*c-n*a,0,l*c-n*o,u*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,p=r*h,m=a*u,v=a*h,y=o*h,x=c*l,b=c*u,w=c*h,T=i.x,R=i.y,M=i.z;return n[0]=(1-(m+y))*T,n[1]=(d+w)*T,n[2]=(p-b)*T,n[3]=0,n[4]=(d-w)*R,n[5]=(1-(f+y))*R,n[6]=(v+x)*R,n[7]=0,n[8]=(p+b)*M,n[9]=(v-x)*M,n[10]=(1-(f+m))*M,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=pi.set(n[0],n[1],n[2]).length(),o=pi.set(n[4],n[5],n[6]).length(),c=pi.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Rt.copy(this);let l=1/a,u=1/o,h=1/c;return Rt.elements[0]*=l,Rt.elements[1]*=l,Rt.elements[2]*=l,Rt.elements[4]*=u,Rt.elements[5]*=u,Rt.elements[6]*=u,Rt.elements[8]*=h,Rt.elements[9]*=h,Rt.elements[10]*=h,t.setFromRotationMatrix(Rt),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,n,r,a,o=tr,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-n),f=(t+e)/(t-e),d=(i+n)/(i-n),p,m;if(c)p=r/(a-r),m=a*r/(a-r);else if(o===tr)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Po)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=tr,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-n),f=-(t+e)/(t-e),d=-(i+n)/(i-n),p,m;if(c)p=1/(a-r),m=a/(a-r);else if(o===tr)p=-2/(a-r),m=-(a+r)/(a-r);else if(o===Po)p=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},pi=new se,Rt=new ct,ep=new se(0,0,0),tp=new se(1,1,1),wn=new se,Zr=new se,bt=new se,su=new ct,au=new mt,Ht=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],u=n[9],h=n[2],f=n[6],d=n[10];switch(t){case"XYZ":this._y=Math.asin(Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(su,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return au.setFromEuler(this),this.setFromQuaternion(au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ht.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},np=0,ou=new se,mi=new mt,nn=new ct,Jr=new se,Ji=new se,ip=new se,rp=new mt,cu=new se(1,0,0),lu=new se(0,1,0),uu=new se(0,0,1),hu={type:"added"},sp={type:"removed"},gi={type:"childadded",child:null},Qa={type:"childremoved",child:null},hn=class s extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new se,t=new Ht,i=new mt,n=new se(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ct},normalMatrix:{value:new ye}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.multiply(mi),this}rotateOnWorldAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.premultiply(mi),this}rotateX(e){return this.rotateOnAxis(cu,e)}rotateY(e){return this.rotateOnAxis(lu,e)}rotateZ(e){return this.rotateOnAxis(uu,e)}translateOnAxis(e,t){return ou.copy(e).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cu,e)}translateY(e){return this.translateOnAxis(lu,e)}translateZ(e){return this.translateOnAxis(uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Jr.copy(e):Jr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nn.lookAt(Ji,Jr,this.up):nn.lookAt(Jr,Ji,this.up),this.quaternion.setFromRotationMatrix(nn),n&&(nn.extractRotation(n.matrixWorld),mi.setFromRotationMatrix(nn),this.quaternion.premultiply(mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hu),gi.child=e,this.dispatchEvent(gi),gi.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sp),Qa.child=e,this.dispatchEvent(Qa),Qa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hu),gi.child=e,this.dispatchEvent(gi),gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,e,ip),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,rp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new se(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function eo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ee=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=wt.workingColorSpace){if(e=Ko(e,1),t=Me(t,0,1),i=Me(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=eo(a,r,e+1/3),this.g=eo(a,r,e),this.b=eo(a,r,e-1/3)}return wt.colorSpaceToWorking(this,n),this}setStyle(e,t=vt){function i(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let i=ku[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cn(e.r),this.g=cn(e.g),this.b=cn(e.b),this}copyLinearToSRGB(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return wt.workingToColorSpace(ot.copy(this),e),Math.round(Me(ot.r*255,0,255))*65536+Math.round(Me(ot.g*255,0,255))*256+Math.round(Me(ot.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(ot.copy(this),t);let i=ot.r,n=ot.g,r=ot.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(n-r)/h+(n<r?6:0);break;case n:c=(r-i)/h+2;break;case r:c=(i-n)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(ot.copy(this),t),e.r=ot.r,e.g=ot.g,e.b=ot.b,e}getStyle(e=vt){wt.workingToColorSpace(ot.copy(this),e);let t=ot.r,i=ot.g,n=ot.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(Kr);let i=nr(En.h,Kr.h,t),n=nr(En.s,Kr.s,t),r=nr(En.l,Kr.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ot=new Ee;Ee.NAMES=ku;var Pt=new se,rn=new se,to=new se,sn=new se,_i=new se,vi=new se,du=new se,no=new se,io=new se,ro=new se,so=new un,ao=new un,oo=new un,An=class s{constructor(e=new se,t=new se,i=new se){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Pt.subVectors(e,t),n.cross(Pt);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Pt.subVectors(n,t),rn.subVectors(i,t),to.subVectors(e,t);let a=Pt.dot(Pt),o=Pt.dot(rn),c=Pt.dot(to),l=rn.dot(rn),u=rn.dot(to),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-o*u)*f,p=(a*u-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,sn)===null?!1:sn.x>=0&&sn.y>=0&&sn.x+sn.y<=1}static getInterpolation(e,t,i,n,r,a,o,c){return this.getBarycoord(e,t,i,n,sn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,sn.x),c.addScaledVector(a,sn.y),c.addScaledVector(o,sn.z),c)}static getInterpolatedAttribute(e,t,i,n,r,a){return so.setScalar(0),ao.setScalar(0),oo.setScalar(0),so.fromBufferAttribute(e,t),ao.fromBufferAttribute(e,i),oo.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(so,r.x),a.addScaledVector(ao,r.y),a.addScaledVector(oo,r.z),a}static isFrontFacing(e,t,i,n){return Pt.subVectors(i,t),rn.subVectors(e,t),Pt.cross(rn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pt.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),Pt.cross(rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;_i.subVectors(n,i),vi.subVectors(r,i),no.subVectors(e,i);let c=_i.dot(no),l=vi.dot(no);if(c<=0&&l<=0)return t.copy(i);io.subVectors(e,n);let u=_i.dot(io),h=vi.dot(io);if(u>=0&&h<=u)return t.copy(n);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(_i,a);ro.subVectors(e,r);let d=_i.dot(ro),p=vi.dot(ro);if(p>=0&&d<=p)return t.copy(r);let m=d*l-c*p;if(m<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(vi,o);let v=u*p-d*h;if(v<=0&&h-u>=0&&d-p>=0)return du.subVectors(r,n),o=(h-u)/(h-u+(d-p)),t.copy(n).addScaledVector(du,o);let y=1/(v+m+f);return a=m*y,o=f*y,t.copy(i).addScaledVector(_i,a).addScaledVector(vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lt=class{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Dt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Dt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Dt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dt):Dt.fromBufferAttribute(r,a),Dt.applyMatrix4(e.matrixWorld),this.expandByPoint(Dt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$r.copy(i.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dt),Dt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ki),Qr.subVectors(this.max,Ki),yi.subVectors(e.a,Ki),xi.subVectors(e.b,Ki),bi.subVectors(e.c,Ki),Mn.subVectors(xi,yi),Tn.subVectors(bi,xi),zn.subVectors(yi,bi);let t=[0,-Mn.z,Mn.y,0,-Tn.z,Tn.y,0,-zn.z,zn.y,Mn.z,0,-Mn.x,Tn.z,0,-Tn.x,zn.z,0,-zn.x,-Mn.y,Mn.x,0,-Tn.y,Tn.x,0,-zn.y,zn.x,0];return!co(t,yi,xi,bi,Qr)||(t=[1,0,0,0,1,0,0,0,1],!co(t,yi,xi,bi,Qr))?!1:(es.crossVectors(Mn,Tn),t=[es.x,es.y,es.z],co(t,yi,xi,bi,Qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(an),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},an=[new se,new se,new se,new se,new se,new se,new se,new se],Dt=new se,$r=new Lt,yi=new se,xi=new se,bi=new se,Mn=new se,Tn=new se,zn=new se,Ki=new se,Qr=new se,es=new se,Vn=new se;function co(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Vn.fromArray(s,r);let o=n.x*Math.abs(Vn.x)+n.y*Math.abs(Vn.y)+n.z*Math.abs(Vn.z),c=e.dot(Vn),l=t.dot(Vn),u=i.dot(Vn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var $e=new se,ts=new ke,ap=0,Gt=class extends Cn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ap++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nu,this.updateRanges=[],this.gpuType=qo,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ts.fromBufferAttribute(this,t),ts.applyMatrix3(e),this.setXY(t,ts.x,ts.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$e.fromBufferAttribute(this,t),$e.applyMatrix3(e),this.setXYZ(t,$e.x,$e.y,$e.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$e.fromBufferAttribute(this,t),$e.applyMatrix4(e),this.setXYZ(t,$e.x,$e.y,$e.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$e.fromBufferAttribute(this,t),$e.applyNormalMatrix(e),this.setXYZ(t,$e.x,$e.y,$e.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$e.fromBufferAttribute(this,t),$e.transformDirection(e),this.setXYZ(t,$e.x,$e.y,$e.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),n=pt(n,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var xs=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var bs=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nt=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},op=new Lt,$i=new se,lo=new se,Hn=class{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):op.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$i.subVectors(e,this.center);let t=$i.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector($i,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($i.copy(e.center).add(lo)),this.expandByPoint($i.copy(e.center).sub(lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cp=0,Mt=new ct,uo=new hn,Si=new se,St=new Lt,Qi=new Lt,tt=new se,Nt=class s extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Df(e)?bs:xs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mt.makeRotationFromQuaternion(e),this.applyMatrix4(Mt),this}rotateX(e){return Mt.makeRotationX(e),this.applyMatrix4(Mt),this}rotateY(e){return Mt.makeRotationY(e),this.applyMatrix4(Mt),this}rotateZ(e){return Mt.makeRotationZ(e),this.applyMatrix4(Mt),this}translate(e,t,i){return Mt.makeTranslation(e,t,i),this.applyMatrix4(Mt),this}scale(e,t,i){return Mt.makeScale(e,t,i),this.applyMatrix4(Mt),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];St.setFromBufferAttribute(r),this.morphTargetsRelative?(tt.addVectors(this.boundingBox.min,St.min),this.boundingBox.expandByPoint(tt),tt.addVectors(this.boundingBox.max,St.max),this.boundingBox.expandByPoint(tt)):(this.boundingBox.expandByPoint(St.min),this.boundingBox.expandByPoint(St.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){let i=this.boundingSphere.center;if(St.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qi.setFromBufferAttribute(o),this.morphTargetsRelative?(tt.addVectors(St.min,Qi.min),St.expandByPoint(tt),tt.addVectors(St.max,Qi.max),St.expandByPoint(tt)):(St.expandByPoint(Qi.min),St.expandByPoint(Qi.max))}St.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)tt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(tt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)tt.fromBufferAttribute(o,l),c&&(Si.fromBufferAttribute(e,l),tt.add(Si)),n=Math.max(n,i.distanceToSquared(tt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Gt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new se,c[C]=new se;let l=new se,u=new se,h=new se,f=new ke,d=new ke,p=new ke,m=new se,v=new se;function y(C,H,S){l.fromBufferAttribute(i,C),u.fromBufferAttribute(i,H),h.fromBufferAttribute(i,S),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,H),p.fromBufferAttribute(r,S),u.sub(l),h.sub(l),d.sub(f),p.sub(f);let F=1/(d.x*p.y-p.x*d.y);isFinite(F)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(F),v.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(F),o[C].add(m),o[H].add(m),o[S].add(m),c[C].add(v),c[H].add(v),c[S].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,H=x.length;C<H;++C){let S=x[C],F=S.start,g=S.count;for(let L=F,B=F+g;L<B;L+=3)y(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let b=new se,w=new se,T=new se,R=new se;function M(C){T.fromBufferAttribute(n,C),R.copy(T);let H=o[C];b.copy(H),b.sub(T.multiplyScalar(T.dot(H))).normalize(),w.crossVectors(R,H);let F=w.dot(c[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,F)}for(let C=0,H=x.length;C<H;++C){let S=x[C],F=S.start,g=S.count;for(let L=F,B=F+g;L<B;L+=3)M(e.getX(L+0)),M(e.getX(L+1)),M(e.getX(L+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new se,r=new se,a=new se,o=new se,c=new se,l=new se,u=new se,h=new se;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),m=e.getX(f+1),v=e.getX(f+2);n.fromBufferAttribute(t,p),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),u.subVectors(a,r),h.subVectors(n,r),u.cross(h),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),o.add(u),c.add(u),l.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)n.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(n,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tt.fromBufferAttribute(e,t),tt.normalize(),e.setXYZ(t,tt.x,tt.y,tt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let m=0,v=c.length;m<v;m++){o.isInterleavedBufferAttribute?d=c[m]*o.data.stride+o.offset:d=c[m]*u;for(let y=0;y<u;y++)f[p++]=l[d++]}return new Gt(f,u,h)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(n[c]=u,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let l in n){let u=n[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ho=new se,lp=new se,up=new ye,Ss=class{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=ho.subVectors(i,t).cross(lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(ho),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||up.getNormalMatrix(e),n=this.coplanarPoint(ho).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hp=0,Wn=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=bu,this.side=Uo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Eu,this.blendEquation=Su,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ss().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var on=new se,fo=new se,ns=new se,is=new se,ws=class{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,on)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=on.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(on.copy(this.origin).addScaledVector(this.direction,t),on.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){fo.copy(e).add(t).multiplyScalar(.5),ns.copy(t).sub(e).normalize(),is.copy(this.origin).sub(fo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ns),o=is.dot(this.direction),c=-is.dot(ns),l=is.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*c-o,f=a*o-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let m=1/u;h*=m,f*=m,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(fo).addScaledVector(ns,f),d}intersectSphere(e,t){if(e.radius<0)return null;on.subVectors(e.center,this.origin);let i=on.dot(this.direction),n=on.dot(on)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,n=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,n=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,on)!==null}intersectTriangle(e,t,i,n,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,m=t.y-a.y,v=t.z-a.z,y=i.x-a.x,x=i.y-a.y,b=i.z-a.z,w=Math.abs(c),T=Math.abs(l),R=Math.abs(u),M,C,H,S,F,g,L,B,N,j,Y,re;if(w>=T&&w>=R?(H=c,g=h,N=p,re=y,c>=0?(M=l,C=u,S=f,F=d,L=m,B=v,j=x,Y=b):(M=u,C=l,S=d,F=f,L=v,B=m,j=b,Y=x)):T>=R?(H=l,g=f,N=m,re=x,l>=0?(M=u,C=c,S=d,F=h,L=v,B=p,j=b,Y=y):(M=c,C=u,S=h,F=d,L=p,B=v,j=y,Y=b)):(H=u,g=d,N=v,re=b,u>=0?(M=c,C=l,S=h,F=f,L=p,B=m,j=y,Y=x):(M=l,C=c,S=f,F=h,L=m,B=p,j=x,Y=y)),H===0)return null;let D=M/H,I=C/H,P=1/H,k=S-D*g,V=F-I*g,te=L-D*N,Z=B-I*N,ne=j-D*re,$=Y-I*re,ie=ne*Z-$*te,oe=k*$-V*ne,he=te*V-Z*k;if(n){if(ie<0||oe<0||he<0)return null}else if((ie<0||oe<0||he<0)&&(ie>0||oe>0||he>0))return null;let ce=ie+oe+he;if(ce===0)return null;let _=P*(ie*g+oe*N+he*re);return(ce>0?_<0:_>0)?null:this.at(_/ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=Oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fu=new ct,Gn=new ws,rs=new Hn,pu=new se,ss=new se,as=new se,os=new se,po=new se,cs=new se,mu=new se,ls=new se,Qe=class extends hn{constructor(e=new Nt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){cs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(po.fromBufferAttribute(h,e),a?cs.addScaledVector(po,u):cs.addScaledVector(po.sub(t),u))}t.add(cs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rs.copy(i.boundingSphere),rs.applyMatrix4(r),Gn.copy(e.ray).recast(e.near),!(rs.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(rs,pu)===null||Gn.origin.distanceToSquared(pu)>(e.far-e.near)**2))&&(fu.copy(r).invert(),Gn.copy(e.ray).applyMatrix4(fu),!(i.boundingBox!==null&&Gn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gn)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,m=f.length;p<m;p++){let v=f[p],y=a[v.materialIndex],x=Math.max(v.start,d.start),b=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let w=x,T=b;w<T;w+=3){let R=o.getX(w),M=o.getX(w+1),C=o.getX(w+2);n=us(this,y,e,i,l,u,h,R,M,C),n&&(n.faceIndex=Math.floor(w/3),n.face.materialIndex=v.materialIndex,t.push(n))}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let v=p,y=m;v<y;v+=3){let x=o.getX(v),b=o.getX(v+1),w=o.getX(v+2);n=us(this,a,e,i,l,u,h,x,b,w),n&&(n.faceIndex=Math.floor(v/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,m=f.length;p<m;p++){let v=f[p],y=a[v.materialIndex],x=Math.max(v.start,d.start),b=Math.min(c.count,Math.min(v.start+v.count,d.start+d.count));for(let w=x,T=b;w<T;w+=3){let R=w,M=w+1,C=w+2;n=us(this,y,e,i,l,u,h,R,M,C),n&&(n.faceIndex=Math.floor(w/3),n.face.materialIndex=v.materialIndex,t.push(n))}}else{let p=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let v=p,y=m;v<y;v+=3){let x=v,b=v+1,w=v+2;n=us(this,a,e,i,l,u,h,x,b,w),n&&(n.faceIndex=Math.floor(v/3),t.push(n))}}}};function dp(s,e,t,i,n,r,a,o){let c;if(e.side===xu?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,e.side===Uo,o),c===null)return null;ls.copy(o),ls.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ls);return l<t.near||l>t.far?null:{distance:l,point:ls.clone(),object:s}}function us(s,e,t,i,n,r,a,o,c,l){s.getVertexPosition(o,ss),s.getVertexPosition(c,as),s.getVertexPosition(l,os);let u=dp(s,e,t,i,ss,as,os,mu);if(u){let h=new se;An.getBarycoord(mu,ss,as,os,h),n&&(u.uv=An.getInterpolatedAttribute(n,o,c,l,h,new ke)),r&&(u.uv1=An.getInterpolatedAttribute(r,o,c,l,h,new ke)),a&&(u.normal=An.getInterpolatedAttribute(a,o,c,l,h,new se),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new se,materialIndex:0};An.getNormal(ss,as,os,f.normal),u.face=f,u.barycoord=h}return u}var rr=class extends Gt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var sr=class extends ln{constructor(e,t,i,n,r,a,o,c,l){super(e,t,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xn=class s extends Nt{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,n,a,2),p("x","z","y",1,-1,e,i,-t,n,a,3),p("x","y","z",1,-1,e,t,i,n,r,4),p("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(h,2));function p(m,v,y,x,b,w,T,R,M,C,H){let S=w/M,F=T/C,g=w/2,L=T/2,B=R/2,N=M+1,j=C+1,Y=0,re=0,D=new se;for(let I=0;I<j;I++){let P=I*F-L;for(let k=0;k<N;k++){let V=k*S-g;D[m]=V*x,D[v]=P*b,D[y]=B,l.push(D.x,D.y,D.z),D[m]=0,D[v]=0,D[y]=R>0?1:-1,u.push(D.x,D.y,D.z),h.push(k/M),h.push(1-I/C),Y+=1}}for(let I=0;I<C;I++)for(let P=0;P<M;P++){let k=f+P+N*I,V=f+P+N*(I+1),te=f+(P+1)+N*(I+1),Z=f+(P+1)+N*I;c.push(k,V,Z),c.push(V,te,Z),re+=6}o.addGroup(d,re,H),d+=re,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Rn=class s extends Nt{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,m=[],v=i/2,y=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function x(){let w=new se,T=new se,R=0,M=(t-e)/i;for(let C=0;C<=r;C++){let H=[],S=C/r,F=S*(t-e)+e;for(let g=0;g<=n;g++){let L=g/n,B=L*c+o,N=Math.sin(B),j=Math.cos(B);T.x=F*N,T.y=-S*i+v,T.z=F*j,h.push(T.x,T.y,T.z),w.set(N,M,j).normalize(),f.push(w.x,w.y,w.z),d.push(L,1-S),H.push(p++)}m.push(H)}for(let C=0;C<n;C++)for(let H=0;H<r;H++){let S=m[H][C],F=m[H+1][C],g=m[H+1][C+1],L=m[H][C+1];(e>0||H!==0)&&(u.push(S,F,L),R+=3),(t>0||H!==r-1)&&(u.push(F,g,L),R+=3)}l.addGroup(y,R,0),y+=R}function b(w){let T=p,R=new ke,M=new se,C=0,H=w===!0?e:t,S=w===!0?1:-1;for(let g=1;g<=n;g++)h.push(0,v*S,0),f.push(0,S,0),d.push(.5,.5),p++;let F=p;for(let g=0;g<=n;g++){let B=g/n*c+o,N=Math.cos(B),j=Math.sin(B);M.x=H*j,M.y=v*S,M.z=H*N,h.push(M.x,M.y,M.z),f.push(0,S,0),R.x=N*.5+.5,R.y=j*.5*S+.5,d.push(R.x,R.y),p++}for(let g=0;g<n;g++){let L=T+g,B=F+g;w===!0?u.push(B,B+1,L):u.push(B+1,B,L),C+=3}l.addGroup(y,C,w===!0?1:2),y+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ar=class s extends Rn{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xt=class s extends Nt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,u=c+1,h=e/o,f=t/c,d=[],p=[],m=[],v=[];for(let y=0;y<u;y++){let x=y*f-a;for(let b=0;b<l;b++){let w=b*h-r;p.push(w,-x,0),m.push(0,0,1),v.push(b/o),v.push(1-y/c)}}for(let y=0;y<c;y++)for(let x=0;x<o;x++){let b=x+l*y,w=x+l*(y+1),T=x+1+l*(y+1),R=x+1+l*y;d.push(b,w,R),d.push(w,T,R)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(m,3)),this.setAttribute("uv",new nt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var or=class s extends Nt{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new se,f=new se,d=[],p=[],m=[],v=[];for(let y=0;y<=i;y++){let x=[],b=y/i,w=a+b*o,T=e*Math.cos(w),R=Math.sqrt(e*e-T*T),M=0;y===0&&a===0?M=.5/t:y===i&&c===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){let H=C/t,S=n+H*r;h.x=-R*Math.cos(S),h.y=T,h.z=R*Math.sin(S),p.push(h.x,h.y,h.z),f.copy(h).normalize(),m.push(f.x,f.y,f.z),v.push(H+M,1-b),x.push(l++)}u.push(x)}for(let y=0;y<i;y++)for(let x=0;x<t;x++){let b=u[y][x+1],w=u[y][x],T=u[y+1][x],R=u[y+1][x+1];(y!==0||a>0)&&d.push(b,w,R),(y!==i-1||c<Math.PI)&&d.push(w,T,R)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(m,3)),this.setAttribute("uv",new nt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Qo(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(gu(n))n.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(gu(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function lt(s){let e={};for(let t=0;t<s.length;t++){let i=Qo(s[t]);for(let n in i)e[n]=i[n]}return e}function gu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}var ec={clone:Qo,merge:lt};var qt=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Du,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var cr=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lr=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function mo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Pn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Es=class extends Pn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:To,endingEnd:To}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ao:r=e,o=2*t-i;break;case Co:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ao:a=e,c=2*i-t;break;case Co:a=1,c=i+n[1]-n[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(n-t),m=p*p,v=m*p,y=-f*v+2*f*m-f*p,x=(1+f)*v+(-1.5-2*f)*m+(-.5+f)*p+1,b=(-1-d)*v+(1.5+d)*m+.5*p,w=d*v-d*m;for(let T=0;T!==o;++T)r[T]=y*a[u+T]+x*a[l+T]+b*a[c+T]+w*a[h+T];return r}},Ms=class extends Pn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(n-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},Ts=class extends Pn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},As=class extends Pn{interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(n-t),m=1-p;for(let v=0;v!==o;++v)r[v]=a[l+v]*m+a[c+v]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let m=a[l+p],v=a[c+p],y=d*f+p*2,x=h[y],b=h[y+1],w=e*f+p*2,T=u[w],R=u[w+1],M=pp(i,t,x,T,n);r[p]=Fu(M,m,b,R,v)}return r}};function Fu(s,e,t,i,n){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function fp(s,e,t,i,n){let r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function pp(s,e,t,i,n){let r=(s-e)/(n-e);for(let a=0;a<8;a++){let o=Fu(r,e,t,i,n)-s;if(Math.abs(o)<1e-10)break;let c=fp(r,e,t,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Et=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wi(t,this.TimeBufferType),this.values=wi(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:wi(e.times,Array),values:wi(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),mo(e.settings)&&(i.settings={inTangents:wi(e.settings.inTangents,Array),outTangents:wi(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ts(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ms(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Es(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new As(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case ms:t=this.InterpolantFactoryMethodLinear;break;case hs:t=this.InterpolantFactoryMethodSmooth;break;case Mo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return ms;case this.InterpolantFactoryMethodSmooth:return hs;case this.InterpolantFactoryMethodBezier:return Mo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;mo(this.settings)&&(_u(this.settings.inTangents,e),_u(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){He("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){He("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(n!==void 0&&Lf(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){He("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===hs,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(n)c=!0;else{let h=o*i,f=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[f+p]||m!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,mo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _u(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}Et.prototype.ValueTypeName="";Et.prototype.TimeBufferType=Float32Array;Et.prototype.ValueBufferType=Float32Array;Et.prototype.DefaultInterpolation=ms;var Dn=class extends Et{constructor(e,t,i){super(e,t,i)}};Dn.prototype.ValueTypeName="bool";Dn.prototype.ValueBufferType=Array;Dn.prototype.DefaultInterpolation=ir;Dn.prototype.InterpolantFactoryMethodLinear=void 0;Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends Et{constructor(e,t,i,n){super(e,t,i,n)}};Cs.prototype.ValueTypeName="color";var Is=class extends Et{constructor(e,t,i,n){super(e,t,i,n)}};Is.prototype.ValueTypeName="number";var Rs=class extends Pn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t),l=e*o;for(let u=l+o;l!==u;l+=4)mt.slerpFlat(r,0,a,l-o,a,l,c);return r}},ur=class extends Et{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Rs(this.times,this.values,this.getValueSize(),e)}};ur.prototype.ValueTypeName="quaternion";ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Ln=class extends Et{constructor(e,t,i){super(e,t,i)}};Ln.prototype.ValueTypeName="string";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=ir;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Et{constructor(e,t,i,n){super(e,t,i,n)}};Ps.prototype.ValueTypeName="vector";var Ds=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&n.onStart!==void 0&&n.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,n.onProgress!==void 0&&n.onProgress(u,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bu=new Ds,Ls=class{constructor(e){this.manager=e!==void 0?e:Bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr=class extends Nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var tc="\\[\\]\\.:\\/",mp=new RegExp("["+tc+"]","g"),nc="[^"+tc+"]",gp="[^"+tc.replace("\\.","")+"]",_p=/((?:WC+[\/:])*)/.source.replace("WC",nc),vp=/(WCOD+)?/.source.replace("WCOD",gp),yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc),xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc),bp=new RegExp("^"+_p+vp+yp+xp+"$"),Sp=["material","materials","bones","map"],Lo=class{constructor(e,t,i){let n=i||ze.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ze=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mp,"")}static parseTrackName(e){let t=bp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Sp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[n];if(a===void 0){let l=t.nodeName;He("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Lo;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ix=new Float32Array(1);var No=class s{static{s.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");var Mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,_m=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Em=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Um=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ug=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Dg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ng=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Wg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$g=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,e0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,r0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Se={alphahash_fragment:Mp,alphahash_pars_fragment:Tp,alphamap_fragment:Ap,alphamap_pars_fragment:Cp,alphatest_fragment:Ip,alphatest_pars_fragment:Rp,aomap_fragment:Pp,aomap_pars_fragment:Dp,batching_pars_vertex:Lp,batching_vertex:Np,begin_vertex:Up,beginnormal_vertex:Op,bsdfs:kp,iridescence_fragment:Fp,bumpmap_pars_fragment:Bp,clipping_planes_fragment:zp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Gp,clipping_planes_vertex:Hp,color_fragment:Wp,color_pars_fragment:Xp,color_pars_vertex:qp,color_vertex:Yp,common:jp,cube_uv_reflection_fragment:Zp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:Kp,displacementmap_vertex:$p,emissivemap_fragment:Qp,emissivemap_pars_fragment:em,colorspace_fragment:tm,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:rm,envmap_pars_fragment:sm,envmap_pars_vertex:am,envmap_physical_pars_fragment:_m,envmap_vertex:om,fog_vertex:cm,fog_pars_vertex:lm,fog_fragment:um,fog_pars_fragment:hm,gradientmap_pars_fragment:dm,lightmap_pars_fragment:fm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:vm,lights_toon_pars_fragment:ym,lights_phong_fragment:xm,lights_phong_pars_fragment:bm,lights_physical_fragment:Sm,lights_physical_pars_fragment:wm,lights_fragment_begin:Em,lights_fragment_maps:Mm,lights_fragment_end:Tm,lightprobes_pars_fragment:Am,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Im,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Pm,map_fragment:Dm,map_pars_fragment:Lm,map_particle_fragment:Nm,map_particle_pars_fragment:Um,metalnessmap_fragment:Om,metalnessmap_pars_fragment:km,morphinstance_vertex:Fm,morphcolor_vertex:Bm,morphnormal_vertex:zm,morphtarget_pars_vertex:Vm,morphtarget_vertex:Gm,normal_fragment_begin:Hm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:qm,normal_vertex:Ym,normalmap_pars_fragment:jm,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:$m,opaque_fragment:Qm,packing:eg,premultiplied_alpha_fragment:tg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:rg,roughnessmap_fragment:sg,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:og,shadowmap_pars_vertex:cg,shadowmap_vertex:lg,shadowmask_pars_fragment:ug,skinbase_vertex:hg,skinning_pars_vertex:dg,skinning_vertex:fg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:_g,tonemapping_pars_fragment:vg,transmission_fragment:yg,transmission_pars_fragment:xg,uv_pars_fragment:bg,uv_pars_vertex:Sg,uv_vertex:wg,worldpos_vertex:Eg,background_vert:Mg,background_frag:Tg,backgroundCube_vert:Ag,backgroundCube_frag:Cg,cube_vert:Ig,cube_frag:Rg,depth_vert:Pg,depth_frag:Dg,distance_vert:Lg,distance_frag:Ng,equirect_vert:Ug,equirect_frag:Og,linedashed_vert:kg,linedashed_frag:Fg,meshbasic_vert:Bg,meshbasic_frag:zg,meshlambert_vert:Vg,meshlambert_frag:Gg,meshmatcap_vert:Hg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:qg,meshphong_vert:Yg,meshphong_frag:jg,meshphysical_vert:Zg,meshphysical_frag:Jg,meshtoon_vert:Kg,meshtoon_frag:$g,points_vert:Qg,points_frag:e0,shadow_vert:t0,shadow_frag:n0,sprite_vert:i0,sprite_frag:r0},fe={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new se},probesMax:{value:new se},probesResolution:{value:new se}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},ic={basic:{uniforms:lt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:lt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:lt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:lt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:lt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:lt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:lt([fe.points,fe.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:lt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:lt([fe.common,fe.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:lt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:lt([fe.sprite,fe.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:lt([fe.common,fe.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:lt([fe.lights,fe.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};ic.physical={uniforms:lt([ic.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var s0=new ye;s0.set(-1,0,0,0,1,0,0,0,1);var EM={[ko]:"LINEAR_TONE_MAPPING",[Fo]:"REINHARD_TONE_MAPPING",[Bo]:"CINEON_TONE_MAPPING",[zo]:"ACES_FILMIC_TONE_MAPPING",[Go]:"AGX_TONE_MAPPING",[Ho]:"NEUTRAL_TONE_MAPPING",[Vo]:"CUSTOM_TONE_MAPPING"};var MM=new Float32Array(16),TM=new Float32Array(9),AM=new Float32Array(4);var CM={[ko]:"Linear",[Fo]:"Reinhard",[Bo]:"Cineon",[zo]:"ACESFilmic",[Go]:"AgX",[Ho]:"Neutral",[Vo]:"Custom"};var IM={[vu]:"SHADOWMAP_TYPE_PCF",[yu]:"SHADOWMAP_TYPE_VSM"};var RM={[Au]:"ENVMAP_TYPE_CUBE",[Xo]:"ENVMAP_TYPE_CUBE",[Cu]:"ENVMAP_TYPE_CUBE_UV"};var PM={[Xo]:"ENVMAP_MODE_REFRACTION"};var DM={[Oo]:"ENVMAP_BLENDING_MULTIPLY",[Mu]:"ENVMAP_BLENDING_MIX",[Tu]:"ENVMAP_BLENDING_ADD"};var a0=new ye;a0.set(-1,0,0,0,1,0,0,0,1);var LM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function c0(){var s=Object.create(null);function e(n,r){var a=n.id,o=n.name,c=n.dependencies;c===void 0&&(c=[]);var l=n.init;l===void 0&&(l=function(){});var u=n.getTransferables;if(u===void 0&&(u=null),!s[a])try{c=c.map(function(f){return f&&f.isWorkerModule&&(e(f,function(d){if(d instanceof Error)throw d}),f=s[f.id].value),f}),l=i("<"+o+">.init",l),u&&(u=i("<"+o+">.getTransferables",u));var h=null;typeof l=="function"?h=l.apply(void 0,c):console.error("worker module init function failed to rehydrate"),s[a]={id:a,value:h,getTransferables:u},r(h)}catch(f){f&&f.noLog||console.error(f),r(f)}}function t(n,r){var a,o=n.id,c=n.args;(!s[o]||typeof s[o].value!="function")&&r(new Error("Worker module "+o+": not found or its 'init' did not return a function"));try{var l=(a=s[o]).value.apply(a,c);l&&typeof l.then=="function"?l.then(u,function(h){return r(h instanceof Error?h:new Error(""+h))}):u(l)}catch(h){r(h)}function u(h){try{var f=s[o].getTransferables&&s[o].getTransferables(h);(!f||!Array.isArray(f)||!f.length)&&(f=void 0),r(h,f)}catch(d){console.error(d),r(d)}}}function i(n,r){var a=void 0;self.troikaDefine=function(c){return a=c};var o=URL.createObjectURL(new Blob(["/** "+n.replace(/\*/g,"")+` **/

troikaDefine(
`+r+`
)`],{type:"application/javascript"}));try{importScripts(o)}catch(c){console.error(c)}return URL.revokeObjectURL(o),delete self.troikaDefine,a}self.addEventListener("message",function(n){var r=n.data,a=r.messageId,o=r.action,c=r.data;try{o==="registerModule"&&e(c,function(l){l instanceof Error?postMessage({messageId:a,success:!1,error:l.message}):postMessage({messageId:a,success:!0,result:{isCallable:typeof l=="function"}})}),o==="callModule"&&t(c,function(l,u){l instanceof Error?postMessage({messageId:a,success:!1,error:l.message}):postMessage({messageId:a,success:!0,result:l},u||void 0)})}catch(l){postMessage({messageId:a,success:!1,error:l.stack})}})}function l0(s){var e=function(){for(var t=[],i=arguments.length;i--;)t[i]=arguments[i];return e._getInitResult().then(function(n){if(typeof n=="function")return n.apply(void 0,t);throw new Error("Worker module function was called but `init` did not return a callable function")})};return e._getInitResult=function(){var t=s.dependencies,i=s.init;t=Array.isArray(t)?t.map(function(r){return r&&(r=r.onMainThread||r,r._getInitResult&&(r=r._getInitResult())),r}):[];var n=Promise.all(t).then(function(r){return i.apply(null,r)});return e._getInitResult=function(){return n},n},e}var Vu=function(){var s=!1;if(typeof window<"u"&&typeof window.document<"u")try{var e=new Worker(URL.createObjectURL(new Blob([""],{type:"application/javascript"})));e.terminate(),s=!0}catch(t){typeof process<"u",console.log("Troika createWorkerModule: web workers not allowed; falling back to main thread execution. Cause: ["+t.message+"]")}return Vu=function(){return s},s},u0=0,h0=0,rc=!1,fr=Object.create(null),pr=Object.create(null),sc=Object.create(null);function qn(s){if((!s||typeof s.init!="function")&&!rc)throw new Error("requires `options.init` function");var e=s.dependencies,t=s.init,i=s.getTransferables,n=s.workerId,r=l0(s);n==null&&(n="#default");var a="workerModule"+ ++u0,o=s.name||a,c=null;e=e&&e.map(function(u){return typeof u=="function"&&!u.workerModuleData&&(rc=!0,u=qn({workerId:n,name:"<"+o+"> function dependency: "+u.name,init:`function(){return (
`+Us(u)+`
)}`}),rc=!1),u&&u.workerModuleData&&(u=u.workerModuleData),u});function l(){for(var u=[],h=arguments.length;h--;)u[h]=arguments[h];if(!Vu())return r.apply(void 0,u);if(!c){c=zu(n,"registerModule",l.workerModuleData);var f=function(){c=null,pr[n].delete(f)};(pr[n]||(pr[n]=new Set)).add(f)}return c.then(function(d){var p=d.isCallable;if(p)return zu(n,"callModule",{id:a,args:u});throw new Error("Worker module function was called but `init` did not return a callable function")})}return l.workerModuleData={isWorkerModule:!0,id:a,name:o,dependencies:e,init:Us(t),getTransferables:i&&Us(i)},l.onMainThread=r,l}function Gu(s){pr[s]&&pr[s].forEach(function(e){e()}),fr[s]&&(fr[s].terminate(),delete fr[s])}function Us(s){var e=s.toString();return!/^function/.test(e)&&/^\w+\s*\(/.test(e)&&(e="function "+e),e}function d0(s){var e=fr[s];if(!e){var t=Us(c0);e=fr[s]=new Worker(URL.createObjectURL(new Blob(["/** Worker Module Bootstrap: "+s.replace(/\*/g,"")+` **/

;(`+t+")()"],{type:"application/javascript"}))),e.onmessage=function(i){var n=i.data,r=n.messageId,a=sc[r];if(!a)throw new Error("WorkerModule response with empty or unknown messageId");delete sc[r],a(n)}}return e}function zu(s,e,t){return new Promise(function(i,n){var r=++h0;sc[r]=function(a){a.success?i(a.result):n(new Error("Error in worker "+e+" call: "+a.error))},d0(s).postMessage({messageId:r,action:e,data:t})})}function ac(){var s=(function(e){function t(D,I,P,k,V,te,Z,ne){var $=1-Z;ne.x=$*$*D+2*$*Z*P+Z*Z*V,ne.y=$*$*I+2*$*Z*k+Z*Z*te}function i(D,I,P,k,V,te,Z,ne,$,ie){var oe=1-$;ie.x=oe*oe*oe*D+3*oe*oe*$*P+3*oe*$*$*V+$*$*$*Z,ie.y=oe*oe*oe*I+3*oe*oe*$*k+3*oe*$*$*te+$*$*$*ne}function n(D,I){for(var P=/([MLQCZ])([^MLQCZ]*)/g,k,V,te,Z,ne;k=P.exec(D);){var $=k[2].replace(/^\s*|\s*$/g,"").split(/[,\s]+/).map(function(ie){return parseFloat(ie)});switch(k[1]){case"M":Z=V=$[0],ne=te=$[1];break;case"L":($[0]!==Z||$[1]!==ne)&&I("L",Z,ne,Z=$[0],ne=$[1]);break;case"Q":{I("Q",Z,ne,Z=$[2],ne=$[3],$[0],$[1]);break}case"C":{I("C",Z,ne,Z=$[4],ne=$[5],$[0],$[1],$[2],$[3]);break}case"Z":(Z!==V||ne!==te)&&I("L",Z,ne,V,te);break}}}function r(D,I,P){P===void 0&&(P=16);var k={x:0,y:0};n(D,function(V,te,Z,ne,$,ie,oe,he,ce){switch(V){case"L":I(te,Z,ne,$);break;case"Q":{for(var _=te,K=Z,q=1;q<P;q++)t(te,Z,ie,oe,ne,$,q/(P-1),k),I(_,K,k.x,k.y),_=k.x,K=k.y;break}case"C":{for(var A=te,E=Z,U=1;U<P;U++)i(te,Z,ie,oe,he,ce,ne,$,U/(P-1),k),I(A,E,k.x,k.y),A=k.x,E=k.y;break}}})}var a="precision highp float;attribute vec2 aUV;varying vec2 vUV;void main(){vUV=aUV;gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",o="precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){gl_FragColor=texture2D(tex,vUV);}",c=new WeakMap,l={premultipliedAlpha:!1,preserveDrawingBuffer:!0,antialias:!1,depth:!1};function u(D,I){var P=D.getContext?D.getContext("webgl",l):D,k=c.get(P);if(!k){let oe=function(A){var E=te[A];if(!E&&(E=te[A]=P.getExtension(A),!E))throw new Error(A+" not supported");return E},he=function(A,E){var U=P.createShader(E);return P.shaderSource(U,A),P.compileShader(U),U},ce=function(A,E,U,W){if(!Z[A]){var J={},G={},X=P.createProgram();P.attachShader(X,he(E,P.VERTEX_SHADER)),P.attachShader(X,he(U,P.FRAGMENT_SHADER)),P.linkProgram(X),Z[A]={program:X,transaction:function(z){P.useProgram(X),z({setUniform:function(Q,ae){for(var le=[],ue=arguments.length-2;ue-- >0;)le[ue]=arguments[ue+2];var _e=G[ae]||(G[ae]=P.getUniformLocation(X,ae));P["uniform"+Q].apply(P,[_e].concat(le))},setAttribute:function(Q,ae,le,ue,_e){var Ae=J[Q];Ae||(Ae=J[Q]={buf:P.createBuffer(),loc:P.getAttribLocation(X,Q),data:null}),P.bindBuffer(P.ARRAY_BUFFER,Ae.buf),P.vertexAttribPointer(Ae.loc,ae,P.FLOAT,!1,0,0),P.enableVertexAttribArray(Ae.loc),V?P.vertexAttribDivisor(Ae.loc,ue):oe("ANGLE_instanced_arrays").vertexAttribDivisorANGLE(Ae.loc,ue),_e!==Ae.data&&(P.bufferData(P.ARRAY_BUFFER,_e,le),Ae.data=_e)}})}}}Z[A].transaction(W)},_=function(A,E){$++;try{P.activeTexture(P.TEXTURE0+$);var U=ne[A];U||(U=ne[A]=P.createTexture(),P.bindTexture(P.TEXTURE_2D,U),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_MIN_FILTER,P.NEAREST),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_MAG_FILTER,P.NEAREST)),P.bindTexture(P.TEXTURE_2D,U),E(U,$)}finally{$--}},K=function(A,E,U){var W=P.createFramebuffer();ie.push(W),P.bindFramebuffer(P.FRAMEBUFFER,W),P.activeTexture(P.TEXTURE0+E),P.bindTexture(P.TEXTURE_2D,A),P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,A,0);try{U(W)}finally{P.deleteFramebuffer(W),P.bindFramebuffer(P.FRAMEBUFFER,ie[--ie.length-1]||null)}},q=function(){te={},Z={},ne={},$=-1,ie.length=0};var V=typeof WebGL2RenderingContext<"u"&&P instanceof WebGL2RenderingContext,te={},Z={},ne={},$=-1,ie=[];P.canvas.addEventListener("webglcontextlost",function(A){q(),A.preventDefault()},!1),c.set(P,k={gl:P,isWebGL2:V,getExtension:oe,withProgram:ce,withTexture:_,withTextureFramebuffer:K,handleContextLoss:q})}I(k)}function h(D,I,P,k,V,te,Z,ne){Z===void 0&&(Z=15),ne===void 0&&(ne=null),u(D,function($){var ie=$.gl,oe=$.withProgram,he=$.withTexture;he("copy",function(ce,_){ie.texImage2D(ie.TEXTURE_2D,0,ie.RGBA,V,te,0,ie.RGBA,ie.UNSIGNED_BYTE,I),oe("copy",a,o,function(K){var q=K.setUniform,A=K.setAttribute;A("aUV",2,ie.STATIC_DRAW,0,new Float32Array([0,0,2,0,0,2])),q("1i","image",_),ie.bindFramebuffer(ie.FRAMEBUFFER,ne||null),ie.disable(ie.BLEND),ie.colorMask(Z&8,Z&4,Z&2,Z&1),ie.viewport(P,k,V,te),ie.scissor(P,k,V,te),ie.drawArrays(ie.TRIANGLES,0,3)})})})}function f(D,I,P){var k=D.width,V=D.height;u(D,function(te){var Z=te.gl,ne=new Uint8Array(k*V*4);Z.readPixels(0,0,k,V,Z.RGBA,Z.UNSIGNED_BYTE,ne),D.width=I,D.height=P,h(Z,ne,0,0,k,V)})}var d=Object.freeze({__proto__:null,withWebGLContext:u,renderImageData:h,resizeWebGLCanvasWithoutClearing:f});function p(D,I,P,k,V,te){te===void 0&&(te=1);var Z=new Uint8Array(D*I),ne=k[2]-k[0],$=k[3]-k[1],ie=[];r(P,function(A,E,U,W){ie.push({x1:A,y1:E,x2:U,y2:W,minX:Math.min(A,U),minY:Math.min(E,W),maxX:Math.max(A,U),maxY:Math.max(E,W)})}),ie.sort(function(A,E){return A.maxX-E.maxX});for(var oe=0;oe<D;oe++)for(var he=0;he<I;he++){var ce=K(k[0]+ne*(oe+.5)/D,k[1]+$*(he+.5)/I),_=Math.pow(1-Math.abs(ce)/V,te)/2;ce<0&&(_=1-_),_=Math.max(0,Math.min(255,Math.round(_*255))),Z[he*D+oe]=_}return Z;function K(A,E){for(var U=1/0,W=1/0,J=ie.length;J--;){var G=ie[J];if(G.maxX+W<=A)break;if(A+W>G.minX&&E-W<G.maxY&&E+W>G.minY){var X=y(A,E,G.x1,G.y1,G.x2,G.y2);X<U&&(U=X,W=Math.sqrt(U))}}return q(A,E)&&(W=-W),W}function q(A,E){for(var U=0,W=ie.length;W--;){var J=ie[W];if(J.maxX<=A)break;var G=J.y1>E!=J.y2>E&&A<(J.x2-J.x1)*(E-J.y1)/(J.y2-J.y1)+J.x1;G&&(U+=J.y1<J.y2?1:-1)}return U!==0}}function m(D,I,P,k,V,te,Z,ne,$,ie){te===void 0&&(te=1),ne===void 0&&(ne=0),$===void 0&&($=0),ie===void 0&&(ie=0),v(D,I,P,k,V,te,Z,null,ne,$,ie)}function v(D,I,P,k,V,te,Z,ne,$,ie,oe){te===void 0&&(te=1),$===void 0&&($=0),ie===void 0&&(ie=0),oe===void 0&&(oe=0);for(var he=p(D,I,P,k,V,te),ce=new Uint8Array(he.length*4),_=0;_<he.length;_++)ce[_*4+oe]=he[_];h(Z,ce,$,ie,D,I,1<<3-oe,ne)}function y(D,I,P,k,V,te){var Z=V-P,ne=te-k,$=Z*Z+ne*ne,ie=$?Math.max(0,Math.min(1,((D-P)*Z+(I-k)*ne)/$)):0,oe=D-(P+ie*Z),he=I-(k+ie*ne);return oe*oe+he*he}var x=Object.freeze({__proto__:null,generate:p,generateIntoCanvas:m,generateIntoFramebuffer:v}),b="precision highp float;uniform vec4 uGlyphBounds;attribute vec2 aUV;attribute vec4 aLineSegment;varying vec4 vLineSegment;varying vec2 vGlyphXY;void main(){vLineSegment=aLineSegment;vGlyphXY=mix(uGlyphBounds.xy,uGlyphBounds.zw,aUV);gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",w="precision highp float;uniform vec4 uGlyphBounds;uniform float uMaxDistance;uniform float uExponent;varying vec4 vLineSegment;varying vec2 vGlyphXY;float absDistToSegment(vec2 point,vec2 lineA,vec2 lineB){vec2 lineDir=lineB-lineA;float lenSq=dot(lineDir,lineDir);float t=lenSq==0.0 ? 0.0 : clamp(dot(point-lineA,lineDir)/lenSq,0.0,1.0);vec2 linePt=lineA+t*lineDir;return distance(point,linePt);}void main(){vec4 seg=vLineSegment;vec2 p=vGlyphXY;float dist=absDistToSegment(p,seg.xy,seg.zw);float val=pow(1.0-clamp(dist/uMaxDistance,0.0,1.0),uExponent)*0.5;bool crossing=(seg.y>p.y!=seg.w>p.y)&&(p.x<(seg.z-seg.x)*(p.y-seg.y)/(seg.w-seg.y)+seg.x);bool crossingUp=crossing&&vLineSegment.y<vLineSegment.w;gl_FragColor=vec4(crossingUp ? 1.0/255.0 : 0.0,crossing&&!crossingUp ? 1.0/255.0 : 0.0,0.0,val);}",T="precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){vec4 color=texture2D(tex,vUV);bool inside=color.r!=color.g;float val=inside ? 1.0-color.a : color.a;gl_FragColor=vec4(val);}",R=new Float32Array([0,0,2,0,0,2]),M=null,C=!1,H={},S=new WeakMap;function F(D){if(!C&&!N(D))throw new Error("WebGL generation not supported")}function g(D,I,P,k,V,te,Z){if(te===void 0&&(te=1),Z===void 0&&(Z=null),!Z&&(Z=M,!Z)){var ne=typeof OffscreenCanvas=="function"?new OffscreenCanvas(1,1):typeof document<"u"?document.createElement("canvas"):null;if(!ne)throw new Error("OffscreenCanvas or DOM canvas not supported");Z=M=ne.getContext("webgl",{depth:!1})}F(Z);var $=new Uint8Array(D*I*4);u(Z,function(ce){var _=ce.gl,K=ce.withTexture,q=ce.withTextureFramebuffer;K("readable",function(A,E){_.texImage2D(_.TEXTURE_2D,0,_.RGBA,D,I,0,_.RGBA,_.UNSIGNED_BYTE,null),q(A,E,function(U){B(D,I,P,k,V,te,_,U,0,0,0),_.readPixels(0,0,D,I,_.RGBA,_.UNSIGNED_BYTE,$)})})});for(var ie=new Uint8Array(D*I),oe=0,he=0;oe<$.length;oe+=4)ie[he++]=$[oe];return ie}function L(D,I,P,k,V,te,Z,ne,$,ie){te===void 0&&(te=1),ne===void 0&&(ne=0),$===void 0&&($=0),ie===void 0&&(ie=0),B(D,I,P,k,V,te,Z,null,ne,$,ie)}function B(D,I,P,k,V,te,Z,ne,$,ie,oe){te===void 0&&(te=1),$===void 0&&($=0),ie===void 0&&(ie=0),oe===void 0&&(oe=0),F(Z);var he=[];r(P,function(ce,_,K,q){he.push(ce,_,K,q)}),he=new Float32Array(he),u(Z,function(ce){var _=ce.gl,K=ce.isWebGL2,q=ce.getExtension,A=ce.withProgram,E=ce.withTexture,U=ce.withTextureFramebuffer,W=ce.handleContextLoss;if(E("rawDistances",function(J,G){(D!==J._lastWidth||I!==J._lastHeight)&&_.texImage2D(_.TEXTURE_2D,0,_.RGBA,J._lastWidth=D,J._lastHeight=I,0,_.RGBA,_.UNSIGNED_BYTE,null),A("main",b,w,function(X){var O=X.setAttribute,z=X.setUniform,ee=!K&&q("ANGLE_instanced_arrays"),Q=!K&&q("EXT_blend_minmax");O("aUV",2,_.STATIC_DRAW,0,R),O("aLineSegment",4,_.DYNAMIC_DRAW,1,he),z.apply(void 0,["4f","uGlyphBounds"].concat(k)),z("1f","uMaxDistance",V),z("1f","uExponent",te),U(J,G,function(ae){_.enable(_.BLEND),_.colorMask(!0,!0,!0,!0),_.viewport(0,0,D,I),_.scissor(0,0,D,I),_.blendFunc(_.ONE,_.ONE),_.blendEquationSeparate(_.FUNC_ADD,K?_.MAX:Q.MAX_EXT),_.clear(_.COLOR_BUFFER_BIT),K?_.drawArraysInstanced(_.TRIANGLES,0,3,he.length/4):ee.drawArraysInstancedANGLE(_.TRIANGLES,0,3,he.length/4)})}),A("post",a,T,function(X){X.setAttribute("aUV",2,_.STATIC_DRAW,0,R),X.setUniform("1i","tex",G),_.bindFramebuffer(_.FRAMEBUFFER,ne),_.disable(_.BLEND),_.colorMask(oe===0,oe===1,oe===2,oe===3),_.viewport($,ie,D,I),_.scissor($,ie,D,I),_.drawArrays(_.TRIANGLES,0,3)})}),_.isContextLost())throw W(),new Error("webgl context lost")})}function N(D){var I=!D||D===M?H:D.canvas||D,P=S.get(I);if(P===void 0){C=!0;var k=null;try{var V=[97,106,97,61,99,137,118,80,80,118,137,99,61,97,106,97],te=g(4,4,"M8,8L16,8L24,24L16,24Z",[0,0,32,32],24,1,D);P=te&&V.length===te.length&&te.every(function(Z,ne){return Z===V[ne]}),P||(k="bad trial run results",console.info(V,te))}catch(Z){P=!1,k=Z.message}k&&console.warn("WebGL SDF generation not supported:",k),C=!1,S.set(I,P)}return P}var j=Object.freeze({__proto__:null,generate:g,generateIntoCanvas:L,generateIntoFramebuffer:B,isSupported:N});function Y(D,I,P,k,V,te){V===void 0&&(V=Math.max(k[2]-k[0],k[3]-k[1])/2),te===void 0&&(te=1);try{return g.apply(j,arguments)}catch(Z){return console.info("WebGL SDF generation failed, falling back to JS",Z),p.apply(x,arguments)}}function re(D,I,P,k,V,te,Z,ne,$,ie){V===void 0&&(V=Math.max(k[2]-k[0],k[3]-k[1])/2),te===void 0&&(te=1),ne===void 0&&(ne=0),$===void 0&&($=0),ie===void 0&&(ie=0);try{return L.apply(j,arguments)}catch(oe){return console.info("WebGL SDF generation failed, falling back to JS",oe),m.apply(x,arguments)}}return e.forEachPathCommand=n,e.generate=Y,e.generateIntoCanvas=re,e.javascript=x,e.pathToLineSegments=r,e.webgl=j,e.webglUtils=d,Object.defineProperty(e,"__esModule",{value:!0}),e})({});return s}function Hu(){var s=(function(e){var t={R:"13k,1a,2,3,3,2+1j,ch+16,a+1,5+2,2+n,5,a,4,6+16,4+3,h+1b,4mo,179q,2+9,2+11,2i9+7y,2+68,4,3+4,5+13,4+3,2+4k,3+29,8+cf,1t+7z,w+17,3+3m,1t+3z,16o1+5r,8+30,8+mc,29+1r,29+4v,75+73",EN:"1c+9,3d+1,6,187+9,513,4+5,7+9,sf+j,175h+9,qw+q,161f+1d,4xt+a,25i+9",ES:"17,2,6dp+1,f+1,av,16vr,mx+1,4o,2",ET:"z+2,3h+3,b+1,ym,3e+1,2o,p4+1,8,6u,7c,g6,1wc,1n9+4,30+1b,2n,6d,qhx+1,h0m,a+1,49+2,63+1,4+1,6bb+3,12jj",AN:"16o+5,2j+9,2+1,35,ed,1ff2+9,87+u",CS:"18,2+1,b,2u,12k,55v,l,17v0,2,3,53,2+1,b",B:"a,3,f+2,2v,690",S:"9,2,k",WS:"c,k,4f4,1vk+a,u,1j,335",ON:"x+1,4+4,h+5,r+5,r+3,z,5+3,2+1,2+1,5,2+2,3+4,o,w,ci+1,8+d,3+d,6+8,2+g,39+1,9,6+1,2,33,b8,3+1,3c+1,7+1,5r,b,7h+3,sa+5,2,3i+6,jg+3,ur+9,2v,ij+1,9g+9,7+a,8m,4+1,49+x,14u,2+2,c+2,e+2,e+2,e+1,i+n,e+e,2+p,u+2,e+2,36+1,2+3,2+1,b,2+2,6+5,2,2,2,h+1,5+4,6+3,3+f,16+2,5+3l,3+81,1y+p,2+40,q+a,m+13,2r+ch,2+9e,75+hf,3+v,2+2w,6e+5,f+6,75+2a,1a+p,2+2g,d+5x,r+b,6+3,4+o,g,6+1,6+2,2k+1,4,2j,5h+z,1m+1,1e+f,t+2,1f+e,d+3,4o+3,2s+1,w,535+1r,h3l+1i,93+2,2s,b+1,3l+x,2v,4g+3,21+3,kz+1,g5v+1,5a,j+9,n+v,2,3,2+8,2+1,3+2,2,3,46+1,4+4,h+5,r+5,r+a,3h+2,4+6,b+4,78,1r+24,4+c,4,1hb,ey+6,103+j,16j+c,1ux+7,5+g,fsh,jdq+1t,4,57+2e,p1,1m,1m,1m,1m,4kt+1,7j+17,5+2r,d+e,3+e,2+e,2+10,m+4,w,1n+5,1q,4z+5,4b+rb,9+c,4+c,4+37,d+2g,8+b,l+b,5+1j,9+9,7+13,9+t,3+1,27+3c,2+29,2+3q,d+d,3+4,4+2,6+6,a+o,8+6,a+2,e+6,16+42,2+1i",BN:"0+8,6+d,2s+5,2+p,e,4m9,1kt+2,2b+5,5+5,17q9+v,7k,6p+8,6+1,119d+3,440+7,96s+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+75,6p+2rz,1ben+1,1ekf+1,1ekf+1",NSM:"lc+33,7o+6,7c+18,2,2+1,2+1,2,21+a,1d+k,h,2u+6,3+5,3+1,2+3,10,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,g+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+g,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,k1+w,2db+2,3y,2p+v,ff+3,30+1,n9x+3,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,r2,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+5,3+1,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2d+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,f0c+4,1o+6,t5,1s+3,2a,f5l+1,43t+2,i+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,gzhy+6n",AL:"16w,3,2,e+1b,z+2,2+2s,g+1,8+1,b+m,2+t,s+2i,c+e,4h+f,1d+1e,1bwe+dp,3+3z,x+c,2+1,35+3y,2rm+z,5+7,b+5,dt+l,c+u,17nl+27,1t+27,4x+6n,3+d",LRO:"6ct",RLO:"6cu",LRE:"6cq",RLE:"6cr",PDF:"6cs",LRI:"6ee",RLI:"6ef",FSI:"6eg",PDI:"6eh"},i={},n={};i.L=1,n[1]="L",Object.keys(t).forEach(function(W,J){i[W]=1<<J+1,n[i[W]]=W}),Object.freeze(i);var r=i.LRI|i.RLI|i.FSI,a=i.L|i.R|i.AL,o=i.B|i.S|i.WS|i.ON|i.FSI|i.LRI|i.RLI|i.PDI,c=i.BN|i.RLE|i.LRE|i.RLO|i.LRO|i.PDF,l=i.S|i.WS|i.B|r|i.PDI|c,u=null;function h(){if(!u){u=new Map;var W=0;for(var J in t)if(t.hasOwnProperty(J))for(var G=t[J],X="",O=void 0,z=!1,ee=0,Q=0;Q<=G.length+1;Q+=1){var ae=G[Q];if(ae!==","&&Q!==G.length)ae==="+"?(z=!0,ee=W=ee+parseInt(X,36),X=""):X+=ae;else{z?O=W+parseInt(X,36):(ee=W=ee+parseInt(X,36),O=W),z=!1,X="",ee=O;for(var le=W;le<O+1;le+=1)u.set(le,i[J])}}}}function f(W){return h(),u.get(W.codePointAt(0))||i.L}function d(W){return n[f(W)]}var p={pairs:"14>1,1e>2,u>2,2wt>1,1>1,1ge>1,1wp>1,1j>1,f>1,hm>1,1>1,u>1,u6>1,1>1,+5,28>1,w>1,1>1,+3,b8>1,1>1,+3,1>3,-1>-1,3>1,1>1,+2,1s>1,1>1,x>1,th>1,1>1,+2,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,4q>1,1e>2,u>2,2>1,+1",canonical:"6f1>-6dx,6dy>-6dx,6ec>-6ed,6ee>-6ed,6ww>2jj,-2ji>2jj,14r4>-1e7l,1e7m>-1e7l,1e7m>-1e5c,1e5d>-1e5b,1e5c>-14qx,14qy>-14qx,14vn>-1ecg,1ech>-1ecg,1edu>-1ecg,1eci>-1ecg,1eda>-1ecg,1eci>-1ecg,1eci>-168q,168r>-168q,168s>-14ye,14yf>-14ye"};function m(W,J){var G=36,X=0,O=new Map,z=J&&new Map,ee;return W.split(",").forEach(function Q(ae){if(ae.indexOf("+")!==-1)for(var le=+ae;le--;)Q(ee);else{ee=ae;var ue=ae.split(">"),_e=ue[0],Ae=ue[1];_e=String.fromCodePoint(X+=parseInt(_e,G)),Ae=String.fromCodePoint(X+=parseInt(Ae,G)),O.set(_e,Ae),J&&z.set(Ae,_e)}}),{map:O,reverseMap:z}}var v,y,x;function b(){if(!v){var W=m(p.pairs,!0),J=W.map,G=W.reverseMap;v=J,y=G,x=m(p.canonical,!1).map}}function w(W){return b(),v.get(W)||null}function T(W){return b(),y.get(W)||null}function R(W){return b(),x.get(W)||null}var M=i.L,C=i.R,H=i.EN,S=i.ES,F=i.ET,g=i.AN,L=i.CS,B=i.B,N=i.S,j=i.ON,Y=i.BN,re=i.NSM,D=i.AL,I=i.LRO,P=i.RLO,k=i.LRE,V=i.RLE,te=i.PDF,Z=i.LRI,ne=i.RLI,$=i.FSI,ie=i.PDI;function oe(W,J){for(var G=125,X=new Uint32Array(W.length),O=0;O<W.length;O++)X[O]=f(W[O]);var z=new Map;function ee(gt,It){var _t=X[gt];X[gt]=It,z.set(_t,z.get(_t)-1),_t&o&&z.set(o,z.get(o)-1),z.set(It,(z.get(It)||0)+1),It&o&&z.set(o,(z.get(o)||0)+1)}for(var Q=new Uint8Array(W.length),ae=new Map,le=[],ue=null,_e=0;_e<W.length;_e++)ue||le.push(ue={start:_e,end:W.length-1,level:J==="rtl"?1:J==="ltr"?0:Kl(_e,!1)}),X[_e]&B&&(ue.end=_e,ue=null);for(var Ae=V|k|P|I|r|ie|te|B,ve=function(gt){return gt+(gt&1?1:2)},Fe=function(gt){return gt+(gt&1?2:1)},Be=0;Be<le.length;Be++){ue=le[Be];var xe=[{_level:ue.level,_override:0,_isolate:0}],de=void 0,we=0,be=0,Ie=0;z.clear();for(var Te=ue.start;Te<=ue.end;Te++){var Ce=X[Te];if(de=xe[xe.length-1],z.set(Ce,(z.get(Ce)||0)+1),Ce&o&&z.set(o,(z.get(o)||0)+1),Ce&Ae)if(Ce&(V|k)){Q[Te]=de._level;var Pe=(Ce===V?Fe:ve)(de._level);Pe<=G&&!we&&!be?xe.push({_level:Pe,_override:0,_isolate:0}):we||be++}else if(Ce&(P|I)){Q[Te]=de._level;var $t=(Ce===P?Fe:ve)(de._level);$t<=G&&!we&&!be?xe.push({_level:$t,_override:Ce&P?C:M,_isolate:0}):we||be++}else if(Ce&r){Ce&$&&(Ce=Kl(Te+1,!0)===1?ne:Z),Q[Te]=de._level,de._override&&ee(Te,de._override);var We=(Ce===ne?Fe:ve)(de._level);We<=G&&we===0&&be===0?(Ie++,xe.push({_level:We,_override:0,_isolate:1,_isolInitIndex:Te})):we++}else if(Ce&ie){if(we>0)we--;else if(Ie>0){for(be=0;!xe[xe.length-1]._isolate;)xe.pop();var yt=xe[xe.length-1]._isolInitIndex;yt!=null&&(ae.set(yt,Te),ae.set(Te,yt)),xe.pop(),Ie--}de=xe[xe.length-1],Q[Te]=de._level,de._override&&ee(Te,de._override)}else Ce&te?(we===0&&(be>0?be--:!de._isolate&&xe.length>1&&(xe.pop(),de=xe[xe.length-1])),Q[Te]=de._level):Ce&B&&(Q[Te]=ue.level);else Q[Te]=de._level,de._override&&Ce!==Y&&ee(Te,de._override)}for(var Xe=[],et=null,dt=ue.start;dt<=ue.end;dt++){var Qt=X[dt];if(!(Qt&c)){var Je=Q[dt],Ue=Qt&r,De=Qt===ie;et&&Je===et._level?(et._end=dt,et._endsWithIsolInit=Ue):Xe.push(et={_start:dt,_end:dt,_level:Je,_startsWithPDI:De,_endsWithIsolInit:Ue})}}for(var Le=[],qe=0;qe<Xe.length;qe++){var Ve=Xe[qe];if(!Ve._startsWithPDI||Ve._startsWithPDI&&!ae.has(Ve._start)){for(var Re=[et=Ve],Ke=void 0;et&&et._endsWithIsolInit&&(Ke=ae.get(et._end))!=null;)for(var Ye=qe+1;Ye<Xe.length;Ye++)if(Xe[Ye]._start===Ke){Re.push(et=Xe[Ye]);break}for(var Ge=[],je=0;je<Re.length;je++)for(var ft=Re[je],Bt=ft._start;Bt<=ft._end;Bt++)Ge.push(Bt);for(var en=Q[Ge[0]],Bn=ue.level,tn=Ge[0]-1;tn>=0;tn--)if(!(X[tn]&c)){Bn=Q[tn];break}var xn=Ge[Ge.length-1],zt=Q[xn],ci=ue.level;if(!(X[xn]&r)){for(var kr=xn+1;kr<=ue.end;kr++)if(!(X[kr]&c)){ci=Q[kr];break}}Le.push({_seqIndices:Ge,_sosType:Math.max(Bn,en)%2?C:M,_eosType:Math.max(ci,zt)%2?C:M})}}for(var Pa=0;Pa<Le.length;Pa++){var Da=Le[Pa],ge=Da._seqIndices,Bi=Da._sosType,xf=Da._eosType,li=Q[ge[0]]&1?C:M;if(z.get(re))for(var Fr=0;Fr<ge.length;Fr++){var Nl=ge[Fr];if(X[Nl]&re){for(var La=Bi,Br=Fr-1;Br>=0;Br--)if(!(X[ge[Br]]&c)){La=X[ge[Br]];break}ee(Nl,La&(r|ie)?j:La)}}if(z.get(H))for(var zr=0;zr<ge.length;zr++){var Ul=ge[zr];if(X[Ul]&H)for(var Vr=zr-1;Vr>=-1;Vr--){var Ol=Vr===-1?Bi:X[ge[Vr]];if(Ol&a){Ol===D&&ee(Ul,g);break}}}if(z.get(D))for(var Na=0;Na<ge.length;Na++){var kl=ge[Na];X[kl]&D&&ee(kl,C)}if(z.get(S)||z.get(L))for(var zi=1;zi<ge.length-1;zi++){var Ua=ge[zi];if(X[Ua]&(S|L)){for(var ui=0,Oa=0,ka=zi-1;ka>=0&&(ui=X[ge[ka]],!!(ui&c));ka--);for(var Fa=zi+1;Fa<ge.length&&(Oa=X[ge[Fa]],!!(Oa&c));Fa++);ui===Oa&&(X[Ua]===S?ui===H:ui&(H|g))&&ee(Ua,ui)}}if(z.get(H))for(var Vt=0;Vt<ge.length;Vt++){var bf=ge[Vt];if(X[bf]&H){for(var Gr=Vt-1;Gr>=0&&X[ge[Gr]]&(F|c);Gr--)ee(ge[Gr],H);for(Vt++;Vt<ge.length&&X[ge[Vt]]&(F|c|H);Vt++)X[ge[Vt]]!==H&&ee(ge[Vt],H)}}if(z.get(F)||z.get(S)||z.get(L))for(var Vi=0;Vi<ge.length;Vi++){var Fl=ge[Vi];if(X[Fl]&(F|S|L)){ee(Fl,j);for(var Hr=Vi-1;Hr>=0&&X[ge[Hr]]&c;Hr--)ee(ge[Hr],j);for(var Wr=Vi+1;Wr<ge.length&&X[ge[Wr]]&c;Wr++)ee(ge[Wr],j)}}if(z.get(H))for(var Ba=0,Bl=Bi;Ba<ge.length;Ba++){var zl=ge[Ba],za=X[zl];za&H?Bl===M&&ee(zl,M):za&a&&(Bl=za)}if(z.get(o)){var Gi=C|H|g,Vl=Gi|M,Xr=[];{for(var hi=[],di=0;di<ge.length;di++)if(X[ge[di]]&o){var Hi=W[ge[di]],Gl=void 0;if(w(Hi)!==null)if(hi.length<63)hi.push({char:Hi,seqIndex:di});else break;else if((Gl=T(Hi))!==null)for(var Wi=hi.length-1;Wi>=0;Wi--){var Va=hi[Wi].char;if(Va===Gl||Va===T(R(Hi))||w(R(Va))===Hi){Xr.push([hi[Wi].seqIndex,di]),hi.length=Wi;break}}}Xr.sort(function(gt,It){return gt[0]-It[0]})}for(var Ga=0;Ga<Xr.length;Ga++){for(var Hl=Xr[Ga],qr=Hl[0],Ha=Hl[1],Wl=!1,Ct=0,Wa=qr+1;Wa<Ha;Wa++){var Xl=ge[Wa];if(X[Xl]&Vl){Wl=!0;var ql=X[Xl]&Gi?C:M;if(ql===li){Ct=ql;break}}}if(Wl&&!Ct){Ct=Bi;for(var Xa=qr-1;Xa>=0;Xa--){var Yl=ge[Xa];if(X[Yl]&Vl){var jl=X[Yl]&Gi?C:M;jl!==li?Ct=jl:Ct=li;break}}}if(Ct){if(X[ge[qr]]=X[ge[Ha]]=Ct,Ct!==li){for(var Xi=qr+1;Xi<ge.length;Xi++)if(!(X[ge[Xi]]&c)){f(W[ge[Xi]])&re&&(X[ge[Xi]]=Ct);break}}if(Ct!==li){for(var qi=Ha+1;qi<ge.length;qi++)if(!(X[ge[qi]]&c)){f(W[ge[qi]])&re&&(X[ge[qi]]=Ct);break}}}}for(var bn=0;bn<ge.length;bn++)if(X[ge[bn]]&o){for(var Zl=bn,qa=bn,Ya=Bi,Yi=bn-1;Yi>=0;Yi--)if(X[ge[Yi]]&c)Zl=Yi;else{Ya=X[ge[Yi]]&Gi?C:M;break}for(var Jl=xf,ji=bn+1;ji<ge.length;ji++)if(X[ge[ji]]&(o|c))qa=ji;else{Jl=X[ge[ji]]&Gi?C:M;break}for(var ja=Zl;ja<=qa;ja++)X[ge[ja]]=Ya===Jl?Ya:li;bn=qa}}}for(var xt=ue.start;xt<=ue.end;xt++){var Sf=Q[xt],Yr=X[xt];if(Sf&1?Yr&(M|H|g)&&Q[xt]++:Yr&C?Q[xt]++:Yr&(g|H)&&(Q[xt]+=2),Yr&c&&(Q[xt]=xt===0?ue.level:Q[xt-1]),xt===ue.end||f(W[xt])&(N|B))for(var jr=xt;jr>=0&&f(W[jr])&l;jr--)Q[jr]=ue.level}}return{levels:Q,paragraphs:le};function Kl(gt,It){for(var _t=gt;_t<W.length;_t++){var Sn=X[_t];if(Sn&(C|D))return 1;if(Sn&(B|M)||It&&Sn===ie)return 0;if(Sn&r){var $l=wf(_t);_t=$l===-1?W.length:$l}}return 0}function wf(gt){for(var It=1,_t=gt+1;_t<W.length;_t++){var Sn=X[_t];if(Sn&B)break;if(Sn&ie){if(--It===0)return _t}else Sn&r&&It++}return-1}}var he="14>1,j>2,t>2,u>2,1a>g,2v3>1,1>1,1ge>1,1wd>1,b>1,1j>1,f>1,ai>3,-2>3,+1,8>1k0,-1jq>1y7,-1y6>1hf,-1he>1h6,-1h5>1ha,-1h8>1qi,-1pu>1,6>3u,-3s>7,6>1,1>1,f>1,1>1,+2,3>1,1>1,+13,4>1,1>1,6>1eo,-1ee>1,3>1mg,-1me>1mk,-1mj>1mi,-1mg>1mi,-1md>1,1>1,+2,1>10k,-103>1,1>1,4>1,5>1,1>1,+10,3>1,1>8,-7>8,+1,-6>7,+1,a>1,1>1,u>1,u6>1,1>1,+5,26>1,1>1,2>1,2>2,8>1,7>1,4>1,1>1,+5,b8>1,1>1,+3,1>3,-2>1,2>1,1>1,+2,c>1,3>1,1>1,+2,h>1,3>1,a>1,1>1,2>1,3>1,1>1,d>1,f>1,3>1,1a>1,1>1,6>1,7>1,13>1,k>1,1>1,+19,4>1,1>1,+2,2>1,1>1,+18,m>1,a>1,1>1,lk>1,1>1,4>1,2>1,f>1,3>1,1>1,+3,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,6>1,4j>1,j>2,t>2,u>2,2>1,+1",ce;function _(){if(!ce){var W=m(he,!0),J=W.map,G=W.reverseMap;G.forEach(function(X,O){J.set(O,X)}),ce=J}}function K(W){return _(),ce.get(W)||null}function q(W,J,G,X){var O=W.length;G=Math.max(0,G==null?0:+G),X=Math.min(O-1,X==null?O-1:+X);for(var z=new Map,ee=G;ee<=X;ee++)if(J[ee]&1){var Q=K(W[ee]);Q!==null&&z.set(ee,Q)}return z}function A(W,J,G,X){var O=W.length;G=Math.max(0,G==null?0:+G),X=Math.min(O-1,X==null?O-1:+X);var z=[];return J.paragraphs.forEach(function(ee){var Q=Math.max(G,ee.start),ae=Math.min(X,ee.end);if(Q<ae){for(var le=J.levels.slice(Q,ae+1),ue=ae;ue>=Q&&f(W[ue])&l;ue--)le[ue]=ee.level;for(var _e=ee.level,Ae=1/0,ve=0;ve<le.length;ve++){var Fe=le[ve];Fe>_e&&(_e=Fe),Fe<Ae&&(Ae=Fe|1)}for(var Be=_e;Be>=Ae;Be--)for(var xe=0;xe<le.length;xe++)if(le[xe]>=Be){for(var de=xe;xe+1<le.length&&le[xe+1]>=Be;)xe++;xe>de&&z.push([de+Q,xe+Q])}}}),z}function E(W,J,G,X){var O=U(W,J,G,X),z=[].concat(W);return O.forEach(function(ee,Q){z[Q]=(J.levels[ee]&1?K(W[ee]):null)||W[ee]}),z.join("")}function U(W,J,G,X){for(var O=A(W,J,G,X),z=[],ee=0;ee<W.length;ee++)z[ee]=ee;return O.forEach(function(Q){for(var ae=Q[0],le=Q[1],ue=z.slice(ae,le+1),_e=ue.length;_e--;)z[le-_e]=ue[_e]}),z}return e.closingToOpeningBracket=T,e.getBidiCharType=f,e.getBidiCharTypeName=d,e.getCanonicalBracket=R,e.getEmbeddingLevels=oe,e.getMirroredCharacter=K,e.getMirroredCharactersMap=q,e.getReorderSegments=A,e.getReorderedIndices=U,e.getReorderedString=E,e.openingToClosingBracket=w,Object.defineProperty(e,"__esModule",{value:!0}),e})({});return s}var cc=/\bvoid\s+main\s*\(\s*\)\s*{/g;function oc(s){let e=/^[ \t]*#include +<([\w\d./]+)>/gm;function t(i,n){let r=Se[n];return r?oc(r):i}return s.replace(e,t)}var rt=[];for(let s=0;s<256;s++)rt[s]=(s<16?"0":"")+s.toString(16);function f0(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rt[s&255]+rt[s>>8&255]+rt[s>>16&255]+rt[s>>24&255]+"-"+rt[e&255]+rt[e>>8&255]+"-"+rt[e>>16&15|64]+rt[e>>24&255]+"-"+rt[t&63|128]+rt[t>>8&255]+"-"+rt[t>>16&255]+rt[t>>24&255]+rt[i&255]+rt[i>>8&255]+rt[i>>16&255]+rt[i>>24&255]).toUpperCase()}var Yn=Object.assign||function(){let s=arguments[0];for(let e=1,t=arguments.length;e<t;e++){let i=arguments[e];if(i)for(let n in i)Object.prototype.hasOwnProperty.call(i,n)&&(s[n]=i[n])}return s},p0=Date.now(),Wu=new WeakMap,Xu=new Map,m0=1e10;function Os(s,e){let t=y0(e),i=Wu.get(s);if(i||Wu.set(s,i=Object.create(null)),i[t])return new i[t];let n=`_onBeforeCompile${t}`,r=function(l,u){s.onBeforeCompile.call(this,l,u);let h=this.customProgramCacheKey()+"|"+l.vertexShader+"|"+l.fragmentShader,f=Xu[h];if(!f){let d=g0(this,l,e,t);f=Xu[h]=d}l.vertexShader=f.vertexShader,l.fragmentShader=f.fragmentShader,Yn(l.uniforms,this.uniforms),e.timeUniform&&(l.uniforms[e.timeUniform]={get value(){return Date.now()-p0}}),this[n]&&this[n](l)},a=function(){return o(e.chained?s:s.clone())},o=function(l){let u=Object.create(l,c);return Object.defineProperty(u,"baseMaterial",{value:s}),Object.defineProperty(u,"id",{value:m0++}),u.uuid=f0(),u.uniforms=Yn({},l.uniforms,e.uniforms),u.defines=Yn({},l.defines,e.defines),u.defines[`TROIKA_DERIVED_MATERIAL_${t}`]="",u.extensions=Yn({},l.extensions,e.extensions),u._listeners=void 0,u},c={constructor:{value:a},isDerivedMaterial:{value:!0},type:{get:()=>s.type,set:l=>{s.type=l}},isDerivedFrom:{writable:!0,configurable:!0,value:function(l){let u=this.baseMaterial;return l===u||u.isDerivedMaterial&&u.isDerivedFrom(l)||!1}},customProgramCacheKey:{writable:!0,configurable:!0,value:function(){return s.customProgramCacheKey()+"|"+t}},onBeforeCompile:{get(){return r},set(l){this[n]=l}},copy:{writable:!0,configurable:!0,value:function(l){return s.copy.call(this,l),!s.isShaderMaterial&&!s.isDerivedMaterial&&(Yn(this.extensions,l.extensions),Yn(this.defines,l.defines),Yn(this.uniforms,ec.clone(l.uniforms))),this}},clone:{writable:!0,configurable:!0,value:function(){let l=new s.constructor;return o(l).copy(this)}},getDepthMaterial:{writable:!0,configurable:!0,value:function(){let l=this._depthMaterial;return l||(l=this._depthMaterial=Os(s.isDerivedMaterial?s.getDepthMaterial():new cr({depthPacking:jo}),e),l.defines.IS_DEPTH_MATERIAL="",l.uniforms=this.uniforms),l}},getDistanceMaterial:{writable:!0,configurable:!0,value:function(){let l=this._distanceMaterial;return l||(l=this._distanceMaterial=Os(s.isDerivedMaterial?s.getDistanceMaterial():new lr,e),l.defines.IS_DISTANCE_MATERIAL="",l.uniforms=this.uniforms),l}},dispose:{writable:!0,configurable:!0,value(){let{_depthMaterial:l,_distanceMaterial:u}=this;l&&l.dispose(),u&&u.dispose(),s.dispose.call(this)}}};return i[t]=a,new a}function g0(s,{vertexShader:e,fragmentShader:t},i,n){let{vertexDefs:r,vertexMainIntro:a,vertexMainOutro:o,vertexTransform:c,fragmentDefs:l,fragmentMainIntro:u,fragmentMainOutro:h,fragmentColorTransform:f,customRewriter:d,timeUniform:p}=i;if(r=r||"",a=a||"",o=o||"",l=l||"",u=u||"",h=h||"",(c||d)&&(e=oc(e)),(f||d)&&(t=t.replace(/^[ \t]*#include <((?:tonemapping|encodings|colorspace|fog|premultiplied_alpha|dithering)_fragment)>/gm,`
//!BEGIN_POST_CHUNK $1
$&
//!END_POST_CHUNK
`),t=oc(t)),d){let m=d({vertexShader:e,fragmentShader:t});e=m.vertexShader,t=m.fragmentShader}if(f){let m=[];t=t.replace(/^\/\/!BEGIN_POST_CHUNK[^]+?^\/\/!END_POST_CHUNK/gm,v=>(m.push(v),"")),h=`${f}
${m.join(`
`)}
${h}`}if(p){let m=`
uniform float ${p};
`;r=m+r,l=m+l}return c&&(e=`vec3 troika_position_${n};
vec3 troika_normal_${n};
vec2 troika_uv_${n};
${e}
`,r=`${r}
void troikaVertexTransform${n}() {
  vec3 position = troika_position_${n};
  vec3 normal = troika_normal_${n};
  vec2 uv = troika_uv_${n};
  ${c}
  troika_position_${n} = position;
  troika_normal_${n} = normal;
  troika_uv_${n} = uv;
}
`,a=`
troika_position_${n} = vec3(position);
troika_normal_${n} = vec3(normal);
troika_uv_${n} = vec2(uv);
troikaVertexTransform${n}();
${a}
`,e=e.replace(/\b(position|normal|uv)\b/g,(m,v,y,x)=>/\battribute\s+vec[23]\s+$/.test(x.substr(0,y))?v:`troika_${v}_${n}`),s.map&&s.map.channel>0||(e=e.replace(/\bMAP_UV\b/g,`troika_uv_${n}`))),e=qu(e,n,r,a,o),t=qu(t,n,l,u,h),{vertexShader:e,fragmentShader:t}}function qu(s,e,t,i,n){return(i||n||t)&&(s=s.replace(cc,`
${t}
void troikaOrigMain${e}() {`),s+=`
void main() {
  ${i}
  troikaOrigMain${e}();
  ${n}
}`),s}function _0(s,e){return s==="uniforms"?void 0:typeof e=="function"?e.toString():e}var v0=0,Yu=new Map;function y0(s){let e=JSON.stringify(s,_0),t=Yu.get(e);return t==null&&Yu.set(e,t=++v0),t}function x0(){return typeof window>"u"&&(self.window=self),(function(s){var e={parse:function(n){var r=e._bin,a=new Uint8Array(n);if(r.readASCII(a,0,4)=="ttcf"){var o=4;r.readUshort(a,o),o+=2,r.readUshort(a,o),o+=2;var c=r.readUint(a,o);o+=4;for(var l=[],u=0;u<c;u++){var h=r.readUint(a,o);o+=4,l.push(e._readFont(a,h))}return l}return[e._readFont(a,0)]},_readFont:function(n,r){var a=e._bin,o=r;a.readFixed(n,r),r+=4;var c=a.readUshort(n,r);r+=2,a.readUshort(n,r),r+=2,a.readUshort(n,r),r+=2,a.readUshort(n,r),r+=2;for(var l=["cmap","head","hhea","maxp","hmtx","name","OS/2","post","loca","glyf","kern","CFF ","GDEF","GPOS","GSUB","SVG "],u={_data:n,_offset:o},h={},f=0;f<c;f++){var d=a.readASCII(n,r,4);r+=4,a.readUint(n,r),r+=4;var p=a.readUint(n,r);r+=4;var m=a.readUint(n,r);r+=4,h[d]={offset:p,length:m}}for(f=0;f<l.length;f++){var v=l[f];h[v]&&(u[v.trim()]=e[v.trim()].parse(n,h[v].offset,h[v].length,u))}return u},_tabOffset:function(n,r,a){for(var o=e._bin,c=o.readUshort(n,a+4),l=a+12,u=0;u<c;u++){var h=o.readASCII(n,l,4);l+=4,o.readUint(n,l),l+=4;var f=o.readUint(n,l);if(l+=4,o.readUint(n,l),l+=4,h==r)return f}return 0}};e._bin={readFixed:function(n,r){return(n[r]<<8|n[r+1])+(n[r+2]<<8|n[r+3])/65540},readF2dot14:function(n,r){return e._bin.readShort(n,r)/16384},readInt:function(n,r){return e._bin._view(n).getInt32(r)},readInt8:function(n,r){return e._bin._view(n).getInt8(r)},readShort:function(n,r){return e._bin._view(n).getInt16(r)},readUshort:function(n,r){return e._bin._view(n).getUint16(r)},readUshorts:function(n,r,a){for(var o=[],c=0;c<a;c++)o.push(e._bin.readUshort(n,r+2*c));return o},readUint:function(n,r){return e._bin._view(n).getUint32(r)},readUint64:function(n,r){return 4294967296*e._bin.readUint(n,r)+e._bin.readUint(n,r+4)},readASCII:function(n,r,a){for(var o="",c=0;c<a;c++)o+=String.fromCharCode(n[r+c]);return o},readUnicode:function(n,r,a){for(var o="",c=0;c<a;c++){var l=n[r++]<<8|n[r++];o+=String.fromCharCode(l)}return o},_tdec:typeof window<"u"&&window.TextDecoder?new window.TextDecoder:null,readUTF8:function(n,r,a){var o=e._bin._tdec;return o&&r==0&&a==n.length?o.decode(n):e._bin.readASCII(n,r,a)},readBytes:function(n,r,a){for(var o=[],c=0;c<a;c++)o.push(n[r+c]);return o},readASCIIArray:function(n,r,a){for(var o=[],c=0;c<a;c++)o.push(String.fromCharCode(n[r+c]));return o},_view:function(n){return n._dataView||(n._dataView=n.buffer?new DataView(n.buffer,n.byteOffset,n.byteLength):new DataView(new Uint8Array(n).buffer))}},e._lctf={},e._lctf.parse=function(n,r,a,o,c){var l=e._bin,u={},h=r;l.readFixed(n,r),r+=4;var f=l.readUshort(n,r);r+=2;var d=l.readUshort(n,r);r+=2;var p=l.readUshort(n,r);return r+=2,u.scriptList=e._lctf.readScriptList(n,h+f),u.featureList=e._lctf.readFeatureList(n,h+d),u.lookupList=e._lctf.readLookupList(n,h+p,c),u},e._lctf.readLookupList=function(n,r,a){var o=e._bin,c=r,l=[],u=o.readUshort(n,r);r+=2;for(var h=0;h<u;h++){var f=o.readUshort(n,r);r+=2;var d=e._lctf.readLookupTable(n,c+f,a);l.push(d)}return l},e._lctf.readLookupTable=function(n,r,a){var o=e._bin,c=r,l={tabs:[]};l.ltype=o.readUshort(n,r),r+=2,l.flag=o.readUshort(n,r),r+=2;var u=o.readUshort(n,r);r+=2;for(var h=l.ltype,f=0;f<u;f++){var d=o.readUshort(n,r);r+=2;var p=a(n,h,c+d,l);l.tabs.push(p)}return l},e._lctf.numOfOnes=function(n){for(var r=0,a=0;a<32;a++)(n>>>a&1)!=0&&r++;return r},e._lctf.readClassDef=function(n,r){var a=e._bin,o=[],c=a.readUshort(n,r);if(r+=2,c==1){var l=a.readUshort(n,r);r+=2;var u=a.readUshort(n,r);r+=2;for(var h=0;h<u;h++)o.push(l+h),o.push(l+h),o.push(a.readUshort(n,r)),r+=2}if(c==2){var f=a.readUshort(n,r);for(r+=2,h=0;h<f;h++)o.push(a.readUshort(n,r)),r+=2,o.push(a.readUshort(n,r)),r+=2,o.push(a.readUshort(n,r)),r+=2}return o},e._lctf.getInterval=function(n,r){for(var a=0;a<n.length;a+=3){var o=n[a],c=n[a+1];if(n[a+2],o<=r&&r<=c)return a}return-1},e._lctf.readCoverage=function(n,r){var a=e._bin,o={};o.fmt=a.readUshort(n,r),r+=2;var c=a.readUshort(n,r);return r+=2,o.fmt==1&&(o.tab=a.readUshorts(n,r,c)),o.fmt==2&&(o.tab=a.readUshorts(n,r,3*c)),o},e._lctf.coverageIndex=function(n,r){var a=n.tab;if(n.fmt==1)return a.indexOf(r);if(n.fmt==2){var o=e._lctf.getInterval(a,r);if(o!=-1)return a[o+2]+(r-a[o])}return-1},e._lctf.readFeatureList=function(n,r){var a=e._bin,o=r,c=[],l=a.readUshort(n,r);r+=2;for(var u=0;u<l;u++){var h=a.readASCII(n,r,4);r+=4;var f=a.readUshort(n,r);r+=2;var d=e._lctf.readFeatureTable(n,o+f);d.tag=h.trim(),c.push(d)}return c},e._lctf.readFeatureTable=function(n,r){var a=e._bin,o=r,c={},l=a.readUshort(n,r);r+=2,l>0&&(c.featureParams=o+l);var u=a.readUshort(n,r);r+=2,c.tab=[];for(var h=0;h<u;h++)c.tab.push(a.readUshort(n,r+2*h));return c},e._lctf.readScriptList=function(n,r){var a=e._bin,o=r,c={},l=a.readUshort(n,r);r+=2;for(var u=0;u<l;u++){var h=a.readASCII(n,r,4);r+=4;var f=a.readUshort(n,r);r+=2,c[h.trim()]=e._lctf.readScriptTable(n,o+f)}return c},e._lctf.readScriptTable=function(n,r){var a=e._bin,o=r,c={},l=a.readUshort(n,r);r+=2,l>0&&(c.default=e._lctf.readLangSysTable(n,o+l));var u=a.readUshort(n,r);r+=2;for(var h=0;h<u;h++){var f=a.readASCII(n,r,4);r+=4;var d=a.readUshort(n,r);r+=2,c[f.trim()]=e._lctf.readLangSysTable(n,o+d)}return c},e._lctf.readLangSysTable=function(n,r){var a=e._bin,o={};a.readUshort(n,r),r+=2,o.reqFeature=a.readUshort(n,r),r+=2;var c=a.readUshort(n,r);return r+=2,o.features=a.readUshorts(n,r,c),o},e.CFF={},e.CFF.parse=function(n,r,a){var o=e._bin;(n=new Uint8Array(n.buffer,r,a))[r=0],n[++r],n[++r],n[++r],r++;var c=[];r=e.CFF.readIndex(n,r,c);for(var l=[],u=0;u<c.length-1;u++)l.push(o.readASCII(n,r+c[u],c[u+1]-c[u]));r+=c[c.length-1];var h=[];r=e.CFF.readIndex(n,r,h);var f=[];for(u=0;u<h.length-1;u++)f.push(e.CFF.readDict(n,r+h[u],r+h[u+1]));r+=h[h.length-1];var d=f[0],p=[];r=e.CFF.readIndex(n,r,p);var m=[];for(u=0;u<p.length-1;u++)m.push(o.readASCII(n,r+p[u],p[u+1]-p[u]));if(r+=p[p.length-1],e.CFF.readSubrs(n,r,d),d.CharStrings){r=d.CharStrings,p=[],r=e.CFF.readIndex(n,r,p);var v=[];for(u=0;u<p.length-1;u++)v.push(o.readBytes(n,r+p[u],p[u+1]-p[u]));d.CharStrings=v}if(d.ROS){r=d.FDArray;var y=[];for(r=e.CFF.readIndex(n,r,y),d.FDArray=[],u=0;u<y.length-1;u++){var x=e.CFF.readDict(n,r+y[u],r+y[u+1]);e.CFF._readFDict(n,x,m),d.FDArray.push(x)}r+=y[y.length-1],r=d.FDSelect,d.FDSelect=[];var b=n[r];if(r++,b!=3)throw b;var w=o.readUshort(n,r);for(r+=2,u=0;u<w+1;u++)d.FDSelect.push(o.readUshort(n,r),n[r+2]),r+=3}return d.Encoding&&(d.Encoding=e.CFF.readEncoding(n,d.Encoding,d.CharStrings.length)),d.charset&&(d.charset=e.CFF.readCharset(n,d.charset,d.CharStrings.length)),e.CFF._readFDict(n,d,m),d},e.CFF._readFDict=function(n,r,a){var o;for(var c in r.Private&&(o=r.Private[1],r.Private=e.CFF.readDict(n,o,o+r.Private[0]),r.Private.Subrs&&e.CFF.readSubrs(n,o+r.Private.Subrs,r.Private)),r)["FamilyName","FontName","FullName","Notice","version","Copyright"].indexOf(c)!=-1&&(r[c]=a[r[c]-426+35])},e.CFF.readSubrs=function(n,r,a){var o=e._bin,c=[];r=e.CFF.readIndex(n,r,c);var l,u=c.length;l=u<1240?107:u<33900?1131:32768,a.Bias=l,a.Subrs=[];for(var h=0;h<c.length-1;h++)a.Subrs.push(o.readBytes(n,r+c[h],c[h+1]-c[h]))},e.CFF.tableSE=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,0,111,112,113,114,0,115,116,117,118,119,120,121,122,0,123,0,124,125,126,127,128,129,130,131,0,132,133,0,134,135,136,137,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,138,0,139,0,0,0,0,140,141,142,143,0,0,0,0,0,144,0,0,0,145,0,0,146,147,148,149,0,0,0,0],e.CFF.glyphByUnicode=function(n,r){for(var a=0;a<n.charset.length;a++)if(n.charset[a]==r)return a;return-1},e.CFF.glyphBySE=function(n,r){return r<0||r>255?-1:e.CFF.glyphByUnicode(n,e.CFF.tableSE[r])},e.CFF.readEncoding=function(n,r,a){e._bin;var o=[".notdef"],c=n[r];if(r++,c!=0)throw"error: unknown encoding format: "+c;var l=n[r];r++;for(var u=0;u<l;u++)o.push(n[r+u]);return o},e.CFF.readCharset=function(n,r,a){var o=e._bin,c=[".notdef"],l=n[r];if(r++,l==0)for(var u=0;u<a;u++){var h=o.readUshort(n,r);r+=2,c.push(h)}else{if(l!=1&&l!=2)throw"error: format: "+l;for(;c.length<a;){h=o.readUshort(n,r),r+=2;var f=0;for(l==1?(f=n[r],r++):(f=o.readUshort(n,r),r+=2),u=0;u<=f;u++)c.push(h),h++}}return c},e.CFF.readIndex=function(n,r,a){var o=e._bin,c=o.readUshort(n,r)+1,l=n[r+=2];if(r++,l==1)for(var u=0;u<c;u++)a.push(n[r+u]);else if(l==2)for(u=0;u<c;u++)a.push(o.readUshort(n,r+2*u));else if(l==3)for(u=0;u<c;u++)a.push(16777215&o.readUint(n,r+3*u-1));else if(c!=1)throw"unsupported offset size: "+l+", count: "+c;return(r+=c*l)-1},e.CFF.getCharString=function(n,r,a){var o=e._bin,c=n[r],l=n[r+1];n[r+2],n[r+3],n[r+4];var u=1,h=null,f=null;c<=20&&(h=c,u=1),c==12&&(h=100*c+l,u=2),21<=c&&c<=27&&(h=c,u=1),c==28&&(f=o.readShort(n,r+1),u=3),29<=c&&c<=31&&(h=c,u=1),32<=c&&c<=246&&(f=c-139,u=1),247<=c&&c<=250&&(f=256*(c-247)+l+108,u=2),251<=c&&c<=254&&(f=256*-(c-251)-l-108,u=2),c==255&&(f=o.readInt(n,r+1)/65535,u=5),a.val=f??"o"+h,a.size=u},e.CFF.readCharString=function(n,r,a){for(var o=r+a,c=e._bin,l=[];r<o;){var u=n[r],h=n[r+1];n[r+2],n[r+3],n[r+4];var f=1,d=null,p=null;u<=20&&(d=u,f=1),u==12&&(d=100*u+h,f=2),u!=19&&u!=20||(d=u,f=2),21<=u&&u<=27&&(d=u,f=1),u==28&&(p=c.readShort(n,r+1),f=3),29<=u&&u<=31&&(d=u,f=1),32<=u&&u<=246&&(p=u-139,f=1),247<=u&&u<=250&&(p=256*(u-247)+h+108,f=2),251<=u&&u<=254&&(p=256*-(u-251)-h-108,f=2),u==255&&(p=c.readInt(n,r+1)/65535,f=5),l.push(p??"o"+d),r+=f}return l},e.CFF.readDict=function(n,r,a){for(var o=e._bin,c={},l=[];r<a;){var u=n[r],h=n[r+1];n[r+2],n[r+3],n[r+4];var f=1,d=null,p=null;if(u==28&&(p=o.readShort(n,r+1),f=3),u==29&&(p=o.readInt(n,r+1),f=5),32<=u&&u<=246&&(p=u-139,f=1),247<=u&&u<=250&&(p=256*(u-247)+h+108,f=2),251<=u&&u<=254&&(p=256*-(u-251)-h-108,f=2),u==255)throw p=o.readInt(n,r+1)/65535,f=5,"unknown number";if(u==30){var m=[];for(f=1;;){var v=n[r+f];f++;var y=v>>4,x=15&v;if(y!=15&&m.push(y),x!=15&&m.push(x),x==15)break}for(var b="",w=[0,1,2,3,4,5,6,7,8,9,".","e","e-","reserved","-","endOfNumber"],T=0;T<m.length;T++)b+=w[m[T]];p=parseFloat(b)}u<=21&&(d=["version","Notice","FullName","FamilyName","Weight","FontBBox","BlueValues","OtherBlues","FamilyBlues","FamilyOtherBlues","StdHW","StdVW","escape","UniqueID","XUID","charset","Encoding","CharStrings","Private","Subrs","defaultWidthX","nominalWidthX"][u],f=1,u==12&&(d=["Copyright","isFixedPitch","ItalicAngle","UnderlinePosition","UnderlineThickness","PaintType","CharstringType","FontMatrix","StrokeWidth","BlueScale","BlueShift","BlueFuzz","StemSnapH","StemSnapV","ForceBold",0,0,"LanguageGroup","ExpansionFactor","initialRandomSeed","SyntheticBase","PostScript","BaseFontName","BaseFontBlend",0,0,0,0,0,0,"ROS","CIDFontVersion","CIDFontRevision","CIDFontType","CIDCount","UIDBase","FDArray","FDSelect","FontName"][h],f=2)),d!=null?(c[d]=l.length==1?l[0]:l,l=[]):l.push(p),r+=f}return c},e.cmap={},e.cmap.parse=function(n,r,a){n=new Uint8Array(n.buffer,r,a),r=0;var o=e._bin,c={};o.readUshort(n,r),r+=2;var l=o.readUshort(n,r);r+=2;var u=[];c.tables=[];for(var h=0;h<l;h++){var f=o.readUshort(n,r);r+=2;var d=o.readUshort(n,r);r+=2;var p=o.readUint(n,r);r+=4;var m="p"+f+"e"+d,v=u.indexOf(p);if(v==-1){var y;v=c.tables.length,u.push(p);var x=o.readUshort(n,p);x==0?y=e.cmap.parse0(n,p):x==4?y=e.cmap.parse4(n,p):x==6?y=e.cmap.parse6(n,p):x==12?y=e.cmap.parse12(n,p):console.debug("unknown format: "+x,f,d,p),c.tables.push(y)}if(c[m]!=null)throw"multiple tables for one platform+encoding";c[m]=v}return c},e.cmap.parse0=function(n,r){var a=e._bin,o={};o.format=a.readUshort(n,r),r+=2;var c=a.readUshort(n,r);r+=2,a.readUshort(n,r),r+=2,o.map=[];for(var l=0;l<c-6;l++)o.map.push(n[r+l]);return o},e.cmap.parse4=function(n,r){var a=e._bin,o=r,c={};c.format=a.readUshort(n,r),r+=2;var l=a.readUshort(n,r);r+=2,a.readUshort(n,r),r+=2;var u=a.readUshort(n,r);r+=2;var h=u/2;c.searchRange=a.readUshort(n,r),r+=2,c.entrySelector=a.readUshort(n,r),r+=2,c.rangeShift=a.readUshort(n,r),r+=2,c.endCount=a.readUshorts(n,r,h),r+=2*h,r+=2,c.startCount=a.readUshorts(n,r,h),r+=2*h,c.idDelta=[];for(var f=0;f<h;f++)c.idDelta.push(a.readShort(n,r)),r+=2;for(c.idRangeOffset=a.readUshorts(n,r,h),r+=2*h,c.glyphIdArray=[];r<o+l;)c.glyphIdArray.push(a.readUshort(n,r)),r+=2;return c},e.cmap.parse6=function(n,r){var a=e._bin,o={};o.format=a.readUshort(n,r),r+=2,a.readUshort(n,r),r+=2,a.readUshort(n,r),r+=2,o.firstCode=a.readUshort(n,r),r+=2;var c=a.readUshort(n,r);r+=2,o.glyphIdArray=[];for(var l=0;l<c;l++)o.glyphIdArray.push(a.readUshort(n,r)),r+=2;return o},e.cmap.parse12=function(n,r){var a=e._bin,o={};o.format=a.readUshort(n,r),r+=2,r+=2,a.readUint(n,r),r+=4,a.readUint(n,r),r+=4;var c=a.readUint(n,r);r+=4,o.groups=[];for(var l=0;l<c;l++){var u=r+12*l,h=a.readUint(n,u+0),f=a.readUint(n,u+4),d=a.readUint(n,u+8);o.groups.push([h,f,d])}return o},e.glyf={},e.glyf.parse=function(n,r,a,o){for(var c=[],l=0;l<o.maxp.numGlyphs;l++)c.push(null);return c},e.glyf._parseGlyf=function(n,r){var a=e._bin,o=n._data,c=e._tabOffset(o,"glyf",n._offset)+n.loca[r];if(n.loca[r]==n.loca[r+1])return null;var l={};if(l.noc=a.readShort(o,c),c+=2,l.xMin=a.readShort(o,c),c+=2,l.yMin=a.readShort(o,c),c+=2,l.xMax=a.readShort(o,c),c+=2,l.yMax=a.readShort(o,c),c+=2,l.xMin>=l.xMax||l.yMin>=l.yMax)return null;if(l.noc>0){l.endPts=[];for(var u=0;u<l.noc;u++)l.endPts.push(a.readUshort(o,c)),c+=2;var h=a.readUshort(o,c);if(c+=2,o.length-c<h)return null;l.instructions=a.readBytes(o,c,h),c+=h;var f=l.endPts[l.noc-1]+1;for(l.flags=[],u=0;u<f;u++){var d=o[c];if(c++,l.flags.push(d),(8&d)!=0){var p=o[c];c++;for(var m=0;m<p;m++)l.flags.push(d),u++}}for(l.xs=[],u=0;u<f;u++){var v=(2&l.flags[u])!=0,y=(16&l.flags[u])!=0;v?(l.xs.push(y?o[c]:-o[c]),c++):y?l.xs.push(0):(l.xs.push(a.readShort(o,c)),c+=2)}for(l.ys=[],u=0;u<f;u++)v=(4&l.flags[u])!=0,y=(32&l.flags[u])!=0,v?(l.ys.push(y?o[c]:-o[c]),c++):y?l.ys.push(0):(l.ys.push(a.readShort(o,c)),c+=2);var x=0,b=0;for(u=0;u<f;u++)x+=l.xs[u],b+=l.ys[u],l.xs[u]=x,l.ys[u]=b}else{var w;l.parts=[];do{w=a.readUshort(o,c),c+=2;var T={m:{a:1,b:0,c:0,d:1,tx:0,ty:0},p1:-1,p2:-1};if(l.parts.push(T),T.glyphIndex=a.readUshort(o,c),c+=2,1&w){var R=a.readShort(o,c);c+=2;var M=a.readShort(o,c);c+=2}else R=a.readInt8(o,c),c++,M=a.readInt8(o,c),c++;2&w?(T.m.tx=R,T.m.ty=M):(T.p1=R,T.p2=M),8&w?(T.m.a=T.m.d=a.readF2dot14(o,c),c+=2):64&w?(T.m.a=a.readF2dot14(o,c),c+=2,T.m.d=a.readF2dot14(o,c),c+=2):128&w&&(T.m.a=a.readF2dot14(o,c),c+=2,T.m.b=a.readF2dot14(o,c),c+=2,T.m.c=a.readF2dot14(o,c),c+=2,T.m.d=a.readF2dot14(o,c),c+=2)}while(32&w);if(256&w){var C=a.readUshort(o,c);for(c+=2,l.instr=[],u=0;u<C;u++)l.instr.push(o[c]),c++}}return l},e.GDEF={},e.GDEF.parse=function(n,r,a,o){var c=r;r+=4;var l=e._bin.readUshort(n,r);return{glyphClassDef:l===0?null:e._lctf.readClassDef(n,c+l)}},e.GPOS={},e.GPOS.parse=function(n,r,a,o){return e._lctf.parse(n,r,a,o,e.GPOS.subt)},e.GPOS.subt=function(n,r,a,o){var c=e._bin,l=a,u={};if(u.fmt=c.readUshort(n,a),a+=2,r==1||r==2||r==3||r==7||r==8&&u.fmt<=2){var h=c.readUshort(n,a);a+=2,u.coverage=e._lctf.readCoverage(n,h+l)}if(r==1&&u.fmt==1){var f=c.readUshort(n,a);a+=2,f!=0&&(u.pos=e.GPOS.readValueRecord(n,a,f))}else if(r==2&&u.fmt>=1&&u.fmt<=2){f=c.readUshort(n,a),a+=2;var d=c.readUshort(n,a);a+=2;var p=e._lctf.numOfOnes(f),m=e._lctf.numOfOnes(d);if(u.fmt==1){u.pairsets=[];var v=c.readUshort(n,a);a+=2;for(var y=0;y<v;y++){var x=l+c.readUshort(n,a);a+=2;var b=c.readUshort(n,x);x+=2;for(var w=[],T=0;T<b;T++){var R=c.readUshort(n,x);x+=2,f!=0&&(g=e.GPOS.readValueRecord(n,x,f),x+=2*p),d!=0&&(L=e.GPOS.readValueRecord(n,x,d),x+=2*m),w.push({gid2:R,val1:g,val2:L})}u.pairsets.push(w)}}if(u.fmt==2){var M=c.readUshort(n,a);a+=2;var C=c.readUshort(n,a);a+=2;var H=c.readUshort(n,a);a+=2;var S=c.readUshort(n,a);for(a+=2,u.classDef1=e._lctf.readClassDef(n,l+M),u.classDef2=e._lctf.readClassDef(n,l+C),u.matrix=[],y=0;y<H;y++){var F=[];for(T=0;T<S;T++){var g=null,L=null;f!=0&&(g=e.GPOS.readValueRecord(n,a,f),a+=2*p),d!=0&&(L=e.GPOS.readValueRecord(n,a,d),a+=2*m),F.push({val1:g,val2:L})}u.matrix.push(F)}}}else if(r==4&&u.fmt==1)u.markCoverage=e._lctf.readCoverage(n,c.readUshort(n,a)+l),u.baseCoverage=e._lctf.readCoverage(n,c.readUshort(n,a+2)+l),u.markClassCount=c.readUshort(n,a+4),u.markArray=e.GPOS.readMarkArray(n,c.readUshort(n,a+6)+l),u.baseArray=e.GPOS.readBaseArray(n,c.readUshort(n,a+8)+l,u.markClassCount);else if(r==6&&u.fmt==1)u.mark1Coverage=e._lctf.readCoverage(n,c.readUshort(n,a)+l),u.mark2Coverage=e._lctf.readCoverage(n,c.readUshort(n,a+2)+l),u.markClassCount=c.readUshort(n,a+4),u.mark1Array=e.GPOS.readMarkArray(n,c.readUshort(n,a+6)+l),u.mark2Array=e.GPOS.readBaseArray(n,c.readUshort(n,a+8)+l,u.markClassCount);else{if(r==9&&u.fmt==1){var B=c.readUshort(n,a);a+=2;var N=c.readUint(n,a);if(a+=4,o.ltype==9)o.ltype=B;else if(o.ltype!=B)throw"invalid extension substitution";return e.GPOS.subt(n,o.ltype,l+N)}console.debug("unsupported GPOS table LookupType",r,"format",u.fmt)}return u},e.GPOS.readValueRecord=function(n,r,a){var o=e._bin,c=[];return c.push(1&a?o.readShort(n,r):0),r+=1&a?2:0,c.push(2&a?o.readShort(n,r):0),r+=2&a?2:0,c.push(4&a?o.readShort(n,r):0),r+=4&a?2:0,c.push(8&a?o.readShort(n,r):0),r+=8&a?2:0,c},e.GPOS.readBaseArray=function(n,r,a){var o=e._bin,c=[],l=r,u=o.readUshort(n,r);r+=2;for(var h=0;h<u;h++){for(var f=[],d=0;d<a;d++)f.push(e.GPOS.readAnchorRecord(n,l+o.readUshort(n,r))),r+=2;c.push(f)}return c},e.GPOS.readMarkArray=function(n,r){var a=e._bin,o=[],c=r,l=a.readUshort(n,r);r+=2;for(var u=0;u<l;u++){var h=e.GPOS.readAnchorRecord(n,a.readUshort(n,r+2)+c);h.markClass=a.readUshort(n,r),o.push(h),r+=4}return o},e.GPOS.readAnchorRecord=function(n,r){var a=e._bin,o={};return o.fmt=a.readUshort(n,r),o.x=a.readShort(n,r+2),o.y=a.readShort(n,r+4),o},e.GSUB={},e.GSUB.parse=function(n,r,a,o){return e._lctf.parse(n,r,a,o,e.GSUB.subt)},e.GSUB.subt=function(n,r,a,o){var c=e._bin,l=a,u={};if(u.fmt=c.readUshort(n,a),a+=2,r!=1&&r!=2&&r!=4&&r!=5&&r!=6)return null;if(r==1||r==2||r==4||r==5&&u.fmt<=2||r==6&&u.fmt<=2){var h=c.readUshort(n,a);a+=2,u.coverage=e._lctf.readCoverage(n,l+h)}if(r==1&&u.fmt>=1&&u.fmt<=2){if(u.fmt==1)u.delta=c.readShort(n,a),a+=2;else if(u.fmt==2){var f=c.readUshort(n,a);a+=2,u.newg=c.readUshorts(n,a,f),a+=2*u.newg.length}}else if(r==2&&u.fmt==1){f=c.readUshort(n,a),a+=2,u.seqs=[];for(var d=0;d<f;d++){var p=c.readUshort(n,a)+l;a+=2;var m=c.readUshort(n,p);u.seqs.push(c.readUshorts(n,p+2,m))}}else if(r==4)for(u.vals=[],f=c.readUshort(n,a),a+=2,d=0;d<f;d++){var v=c.readUshort(n,a);a+=2,u.vals.push(e.GSUB.readLigatureSet(n,l+v))}else if(r==5&&u.fmt==2){if(u.fmt==2){var y=c.readUshort(n,a);a+=2,u.cDef=e._lctf.readClassDef(n,l+y),u.scset=[];var x=c.readUshort(n,a);for(a+=2,d=0;d<x;d++){var b=c.readUshort(n,a);a+=2,u.scset.push(b==0?null:e.GSUB.readSubClassSet(n,l+b))}}}else if(r==6&&u.fmt==3){if(u.fmt==3){for(d=0;d<3;d++){f=c.readUshort(n,a),a+=2;for(var w=[],T=0;T<f;T++)w.push(e._lctf.readCoverage(n,l+c.readUshort(n,a+2*T)));a+=2*f,d==0&&(u.backCvg=w),d==1&&(u.inptCvg=w),d==2&&(u.ahedCvg=w)}f=c.readUshort(n,a),a+=2,u.lookupRec=e.GSUB.readSubstLookupRecords(n,a,f)}}else{if(r==7&&u.fmt==1){var R=c.readUshort(n,a);a+=2;var M=c.readUint(n,a);if(a+=4,o.ltype==9)o.ltype=R;else if(o.ltype!=R)throw"invalid extension substitution";return e.GSUB.subt(n,o.ltype,l+M)}console.debug("unsupported GSUB table LookupType",r,"format",u.fmt)}return u},e.GSUB.readSubClassSet=function(n,r){var a=e._bin.readUshort,o=r,c=[],l=a(n,r);r+=2;for(var u=0;u<l;u++){var h=a(n,r);r+=2,c.push(e.GSUB.readSubClassRule(n,o+h))}return c},e.GSUB.readSubClassRule=function(n,r){var a=e._bin.readUshort,o={},c=a(n,r),l=a(n,r+=2);r+=2,o.input=[];for(var u=0;u<c-1;u++)o.input.push(a(n,r)),r+=2;return o.substLookupRecords=e.GSUB.readSubstLookupRecords(n,r,l),o},e.GSUB.readSubstLookupRecords=function(n,r,a){for(var o=e._bin.readUshort,c=[],l=0;l<a;l++)c.push(o(n,r),o(n,r+2)),r+=4;return c},e.GSUB.readChainSubClassSet=function(n,r){var a=e._bin,o=r,c=[],l=a.readUshort(n,r);r+=2;for(var u=0;u<l;u++){var h=a.readUshort(n,r);r+=2,c.push(e.GSUB.readChainSubClassRule(n,o+h))}return c},e.GSUB.readChainSubClassRule=function(n,r){for(var a=e._bin,o={},c=["backtrack","input","lookahead"],l=0;l<c.length;l++){var u=a.readUshort(n,r);r+=2,l==1&&u--,o[c[l]]=a.readUshorts(n,r,u),r+=2*o[c[l]].length}return u=a.readUshort(n,r),r+=2,o.subst=a.readUshorts(n,r,2*u),r+=2*o.subst.length,o},e.GSUB.readLigatureSet=function(n,r){var a=e._bin,o=r,c=[],l=a.readUshort(n,r);r+=2;for(var u=0;u<l;u++){var h=a.readUshort(n,r);r+=2,c.push(e.GSUB.readLigature(n,o+h))}return c},e.GSUB.readLigature=function(n,r){var a=e._bin,o={chain:[]};o.nglyph=a.readUshort(n,r),r+=2;var c=a.readUshort(n,r);r+=2;for(var l=0;l<c-1;l++)o.chain.push(a.readUshort(n,r)),r+=2;return o},e.head={},e.head.parse=function(n,r,a){var o=e._bin,c={};return o.readFixed(n,r),r+=4,c.fontRevision=o.readFixed(n,r),r+=4,o.readUint(n,r),r+=4,o.readUint(n,r),r+=4,c.flags=o.readUshort(n,r),r+=2,c.unitsPerEm=o.readUshort(n,r),r+=2,c.created=o.readUint64(n,r),r+=8,c.modified=o.readUint64(n,r),r+=8,c.xMin=o.readShort(n,r),r+=2,c.yMin=o.readShort(n,r),r+=2,c.xMax=o.readShort(n,r),r+=2,c.yMax=o.readShort(n,r),r+=2,c.macStyle=o.readUshort(n,r),r+=2,c.lowestRecPPEM=o.readUshort(n,r),r+=2,c.fontDirectionHint=o.readShort(n,r),r+=2,c.indexToLocFormat=o.readShort(n,r),r+=2,c.glyphDataFormat=o.readShort(n,r),r+=2,c},e.hhea={},e.hhea.parse=function(n,r,a){var o=e._bin,c={};return o.readFixed(n,r),r+=4,c.ascender=o.readShort(n,r),r+=2,c.descender=o.readShort(n,r),r+=2,c.lineGap=o.readShort(n,r),r+=2,c.advanceWidthMax=o.readUshort(n,r),r+=2,c.minLeftSideBearing=o.readShort(n,r),r+=2,c.minRightSideBearing=o.readShort(n,r),r+=2,c.xMaxExtent=o.readShort(n,r),r+=2,c.caretSlopeRise=o.readShort(n,r),r+=2,c.caretSlopeRun=o.readShort(n,r),r+=2,c.caretOffset=o.readShort(n,r),r+=2,r+=8,c.metricDataFormat=o.readShort(n,r),r+=2,c.numberOfHMetrics=o.readUshort(n,r),r+=2,c},e.hmtx={},e.hmtx.parse=function(n,r,a,o){for(var c=e._bin,l={aWidth:[],lsBearing:[]},u=0,h=0,f=0;f<o.maxp.numGlyphs;f++)f<o.hhea.numberOfHMetrics&&(u=c.readUshort(n,r),r+=2,h=c.readShort(n,r),r+=2),l.aWidth.push(u),l.lsBearing.push(h);return l},e.kern={},e.kern.parse=function(n,r,a,o){var c=e._bin,l=c.readUshort(n,r);if(r+=2,l==1)return e.kern.parseV1(n,r-2,a,o);var u=c.readUshort(n,r);r+=2;for(var h={glyph1:[],rval:[]},f=0;f<u;f++){r+=2,a=c.readUshort(n,r),r+=2;var d=c.readUshort(n,r);r+=2;var p=d>>>8;if((p&=15)!=0)throw"unknown kern table format: "+p;r=e.kern.readFormat0(n,r,h)}return h},e.kern.parseV1=function(n,r,a,o){var c=e._bin;c.readFixed(n,r),r+=4;var l=c.readUint(n,r);r+=4;for(var u={glyph1:[],rval:[]},h=0;h<l;h++){c.readUint(n,r),r+=4;var f=c.readUshort(n,r);r+=2,c.readUshort(n,r),r+=2;var d=f>>>8;if((d&=15)!=0)throw"unknown kern table format: "+d;r=e.kern.readFormat0(n,r,u)}return u},e.kern.readFormat0=function(n,r,a){var o=e._bin,c=-1,l=o.readUshort(n,r);r+=2,o.readUshort(n,r),r+=2,o.readUshort(n,r),r+=2,o.readUshort(n,r),r+=2;for(var u=0;u<l;u++){var h=o.readUshort(n,r);r+=2;var f=o.readUshort(n,r);r+=2;var d=o.readShort(n,r);r+=2,h!=c&&(a.glyph1.push(h),a.rval.push({glyph2:[],vals:[]}));var p=a.rval[a.rval.length-1];p.glyph2.push(f),p.vals.push(d),c=h}return r},e.loca={},e.loca.parse=function(n,r,a,o){var c=e._bin,l=[],u=o.head.indexToLocFormat,h=o.maxp.numGlyphs+1;if(u==0)for(var f=0;f<h;f++)l.push(c.readUshort(n,r+(f<<1))<<1);if(u==1)for(f=0;f<h;f++)l.push(c.readUint(n,r+(f<<2)));return l},e.maxp={},e.maxp.parse=function(n,r,a){var o=e._bin,c={},l=o.readUint(n,r);return r+=4,c.numGlyphs=o.readUshort(n,r),r+=2,l==65536&&(c.maxPoints=o.readUshort(n,r),r+=2,c.maxContours=o.readUshort(n,r),r+=2,c.maxCompositePoints=o.readUshort(n,r),r+=2,c.maxCompositeContours=o.readUshort(n,r),r+=2,c.maxZones=o.readUshort(n,r),r+=2,c.maxTwilightPoints=o.readUshort(n,r),r+=2,c.maxStorage=o.readUshort(n,r),r+=2,c.maxFunctionDefs=o.readUshort(n,r),r+=2,c.maxInstructionDefs=o.readUshort(n,r),r+=2,c.maxStackElements=o.readUshort(n,r),r+=2,c.maxSizeOfInstructions=o.readUshort(n,r),r+=2,c.maxComponentElements=o.readUshort(n,r),r+=2,c.maxComponentDepth=o.readUshort(n,r),r+=2),c},e.name={},e.name.parse=function(n,r,a){var o=e._bin,c={};o.readUshort(n,r),r+=2;var l=o.readUshort(n,r);r+=2,o.readUshort(n,r);for(var u,h=["copyright","fontFamily","fontSubfamily","ID","fullName","version","postScriptName","trademark","manufacturer","designer","description","urlVendor","urlDesigner","licence","licenceURL","---","typoFamilyName","typoSubfamilyName","compatibleFull","sampleText","postScriptCID","wwsFamilyName","wwsSubfamilyName","lightPalette","darkPalette"],f=r+=2,d=0;d<l;d++){var p=o.readUshort(n,r);r+=2;var m=o.readUshort(n,r);r+=2;var v=o.readUshort(n,r);r+=2;var y=o.readUshort(n,r);r+=2;var x=o.readUshort(n,r);r+=2;var b=o.readUshort(n,r);r+=2;var w,T=h[y],R=f+12*l+b;if(p==0)w=o.readUnicode(n,R,x/2);else if(p==3&&m==0)w=o.readUnicode(n,R,x/2);else if(m==0)w=o.readASCII(n,R,x);else if(m==1)w=o.readUnicode(n,R,x/2);else if(m==3)w=o.readUnicode(n,R,x/2);else{if(p!=1)throw"unknown encoding "+m+", platformID: "+p;w=o.readASCII(n,R,x),console.debug("reading unknown MAC encoding "+m+" as ASCII")}var M="p"+p+","+v.toString(16);c[M]==null&&(c[M]={}),c[M][T!==void 0?T:y]=w,c[M]._lang=v}for(var C in c)if(c[C].postScriptName!=null&&c[C]._lang==1033)return c[C];for(var C in c)if(c[C].postScriptName!=null&&c[C]._lang==0)return c[C];for(var C in c)if(c[C].postScriptName!=null&&c[C]._lang==3084)return c[C];for(var C in c)if(c[C].postScriptName!=null)return c[C];for(var C in c){u=C;break}return console.debug("returning name table with languageID "+c[u]._lang),c[u]},e["OS/2"]={},e["OS/2"].parse=function(n,r,a){var o=e._bin.readUshort(n,r);r+=2;var c={};if(o==0)e["OS/2"].version0(n,r,c);else if(o==1)e["OS/2"].version1(n,r,c);else if(o==2||o==3||o==4)e["OS/2"].version2(n,r,c);else{if(o!=5)throw"unknown OS/2 table version: "+o;e["OS/2"].version5(n,r,c)}return c},e["OS/2"].version0=function(n,r,a){var o=e._bin;return a.xAvgCharWidth=o.readShort(n,r),r+=2,a.usWeightClass=o.readUshort(n,r),r+=2,a.usWidthClass=o.readUshort(n,r),r+=2,a.fsType=o.readUshort(n,r),r+=2,a.ySubscriptXSize=o.readShort(n,r),r+=2,a.ySubscriptYSize=o.readShort(n,r),r+=2,a.ySubscriptXOffset=o.readShort(n,r),r+=2,a.ySubscriptYOffset=o.readShort(n,r),r+=2,a.ySuperscriptXSize=o.readShort(n,r),r+=2,a.ySuperscriptYSize=o.readShort(n,r),r+=2,a.ySuperscriptXOffset=o.readShort(n,r),r+=2,a.ySuperscriptYOffset=o.readShort(n,r),r+=2,a.yStrikeoutSize=o.readShort(n,r),r+=2,a.yStrikeoutPosition=o.readShort(n,r),r+=2,a.sFamilyClass=o.readShort(n,r),r+=2,a.panose=o.readBytes(n,r,10),r+=10,a.ulUnicodeRange1=o.readUint(n,r),r+=4,a.ulUnicodeRange2=o.readUint(n,r),r+=4,a.ulUnicodeRange3=o.readUint(n,r),r+=4,a.ulUnicodeRange4=o.readUint(n,r),r+=4,a.achVendID=[o.readInt8(n,r),o.readInt8(n,r+1),o.readInt8(n,r+2),o.readInt8(n,r+3)],r+=4,a.fsSelection=o.readUshort(n,r),r+=2,a.usFirstCharIndex=o.readUshort(n,r),r+=2,a.usLastCharIndex=o.readUshort(n,r),r+=2,a.sTypoAscender=o.readShort(n,r),r+=2,a.sTypoDescender=o.readShort(n,r),r+=2,a.sTypoLineGap=o.readShort(n,r),r+=2,a.usWinAscent=o.readUshort(n,r),r+=2,a.usWinDescent=o.readUshort(n,r),r+=2},e["OS/2"].version1=function(n,r,a){var o=e._bin;return r=e["OS/2"].version0(n,r,a),a.ulCodePageRange1=o.readUint(n,r),r+=4,a.ulCodePageRange2=o.readUint(n,r),r+=4},e["OS/2"].version2=function(n,r,a){var o=e._bin;return r=e["OS/2"].version1(n,r,a),a.sxHeight=o.readShort(n,r),r+=2,a.sCapHeight=o.readShort(n,r),r+=2,a.usDefault=o.readUshort(n,r),r+=2,a.usBreak=o.readUshort(n,r),r+=2,a.usMaxContext=o.readUshort(n,r),r+=2},e["OS/2"].version5=function(n,r,a){var o=e._bin;return r=e["OS/2"].version2(n,r,a),a.usLowerOpticalPointSize=o.readUshort(n,r),r+=2,a.usUpperOpticalPointSize=o.readUshort(n,r),r+=2},e.post={},e.post.parse=function(n,r,a){var o=e._bin,c={};return c.version=o.readFixed(n,r),r+=4,c.italicAngle=o.readFixed(n,r),r+=4,c.underlinePosition=o.readShort(n,r),r+=2,c.underlineThickness=o.readShort(n,r),r+=2,c},e==null&&(e={}),e.U==null&&(e.U={}),e.U.codeToGlyph=function(n,r){var a=n.cmap,o=-1;if(a.p0e4!=null?o=a.p0e4:a.p3e1!=null?o=a.p3e1:a.p1e0!=null?o=a.p1e0:a.p0e3!=null&&(o=a.p0e3),o==-1)throw"no familiar platform and encoding!";var c=a.tables[o];if(c.format==0)return r>=c.map.length?0:c.map[r];if(c.format==4){for(var l=-1,u=0;u<c.endCount.length;u++)if(r<=c.endCount[u]){l=u;break}return l==-1||c.startCount[l]>r?0:65535&(c.idRangeOffset[l]!=0?c.glyphIdArray[r-c.startCount[l]+(c.idRangeOffset[l]>>1)-(c.idRangeOffset.length-l)]:r+c.idDelta[l])}if(c.format==12){if(r>c.groups[c.groups.length-1][1])return 0;for(u=0;u<c.groups.length;u++){var h=c.groups[u];if(h[0]<=r&&r<=h[1])return h[2]+(r-h[0])}return 0}throw"unknown cmap table format "+c.format},e.U.glyphToPath=function(n,r){var a={cmds:[],crds:[]};if(n.SVG&&n.SVG.entries[r]){var o=n.SVG.entries[r];return o==null?a:(typeof o=="string"&&(o=e.SVG.toPath(o),n.SVG.entries[r]=o),o)}if(n.CFF){var c={x:0,y:0,stack:[],nStems:0,haveWidth:!1,width:n.CFF.Private?n.CFF.Private.defaultWidthX:0,open:!1},l=n.CFF,u=n.CFF.Private;if(l.ROS){for(var h=0;l.FDSelect[h+2]<=r;)h+=2;u=l.FDArray[l.FDSelect[h+1]].Private}e.U._drawCFF(n.CFF.CharStrings[r],c,l,u,a)}else n.glyf&&e.U._drawGlyf(r,n,a);return a},e.U._drawGlyf=function(n,r,a){var o=r.glyf[n];o==null&&(o=r.glyf[n]=e.glyf._parseGlyf(r,n)),o!=null&&(o.noc>-1?e.U._simpleGlyph(o,a):e.U._compoGlyph(o,r,a))},e.U._simpleGlyph=function(n,r){for(var a=0;a<n.noc;a++){for(var o=a==0?0:n.endPts[a-1]+1,c=n.endPts[a],l=o;l<=c;l++){var u=l==o?c:l-1,h=l==c?o:l+1,f=1&n.flags[l],d=1&n.flags[u],p=1&n.flags[h],m=n.xs[l],v=n.ys[l];if(l==o)if(f){if(!d){e.U.P.moveTo(r,m,v);continue}e.U.P.moveTo(r,n.xs[u],n.ys[u])}else d?e.U.P.moveTo(r,n.xs[u],n.ys[u]):e.U.P.moveTo(r,(n.xs[u]+m)/2,(n.ys[u]+v)/2);f?d&&e.U.P.lineTo(r,m,v):p?e.U.P.qcurveTo(r,m,v,n.xs[h],n.ys[h]):e.U.P.qcurveTo(r,m,v,(m+n.xs[h])/2,(v+n.ys[h])/2)}e.U.P.closePath(r)}},e.U._compoGlyph=function(n,r,a){for(var o=0;o<n.parts.length;o++){var c={cmds:[],crds:[]},l=n.parts[o];e.U._drawGlyf(l.glyphIndex,r,c);for(var u=l.m,h=0;h<c.crds.length;h+=2){var f=c.crds[h],d=c.crds[h+1];a.crds.push(f*u.a+d*u.b+u.tx),a.crds.push(f*u.c+d*u.d+u.ty)}for(h=0;h<c.cmds.length;h++)a.cmds.push(c.cmds[h])}},e.U._getGlyphClass=function(n,r){var a=e._lctf.getInterval(r,n);return a==-1?0:r[a+2]},e.U._applySubs=function(n,r,a,o){for(var c=n.length-r-1,l=0;l<a.tabs.length;l++)if(a.tabs[l]!=null){var u,h=a.tabs[l];if(!h.coverage||(u=e._lctf.coverageIndex(h.coverage,n[r]))!=-1){if(a.ltype==1)n[r],h.fmt==1?n[r]=n[r]+h.delta:n[r]=h.newg[u];else if(a.ltype==4)for(var f=h.vals[u],d=0;d<f.length;d++){var p=f[d],m=p.chain.length;if(!(m>c)){for(var v=!0,y=0,x=0;x<m;x++){for(;n[r+y+(1+x)]==-1;)y++;p.chain[x]!=n[r+y+(1+x)]&&(v=!1)}if(v){for(n[r]=p.nglyph,x=0;x<m+y;x++)n[r+x+1]=-1;break}}}else if(a.ltype==5&&h.fmt==2)for(var b=e._lctf.getInterval(h.cDef,n[r]),w=h.cDef[b+2],T=h.scset[w],R=0;R<T.length;R++){var M=T[R],C=M.input;if(!(C.length>c)){for(v=!0,x=0;x<C.length;x++){var H=e._lctf.getInterval(h.cDef,n[r+1+x]);if(b==-1&&h.cDef[H+2]!=C[x]){v=!1;break}}if(v){var S=M.substLookupRecords;for(d=0;d<S.length;d+=2)S[d],S[d+1]}}}else if(a.ltype==6&&h.fmt==3){if(!e.U._glsCovered(n,h.backCvg,r-h.backCvg.length)||!e.U._glsCovered(n,h.inptCvg,r)||!e.U._glsCovered(n,h.ahedCvg,r+h.inptCvg.length))continue;var F=h.lookupRec;for(R=0;R<F.length;R+=2){b=F[R];var g=o[F[R+1]];e.U._applySubs(n,r+b,g,o)}}}}},e.U._glsCovered=function(n,r,a){for(var o=0;o<r.length;o++)if(e._lctf.coverageIndex(r[o],n[a+o])==-1)return!1;return!0},e.U.glyphsToPath=function(n,r,a){for(var o={cmds:[],crds:[]},c=0,l=0;l<r.length;l++){var u=r[l];if(u!=-1){for(var h=l<r.length-1&&r[l+1]!=-1?r[l+1]:0,f=e.U.glyphToPath(n,u),d=0;d<f.crds.length;d+=2)o.crds.push(f.crds[d]+c),o.crds.push(f.crds[d+1]);for(a&&o.cmds.push(a),d=0;d<f.cmds.length;d++)o.cmds.push(f.cmds[d]);a&&o.cmds.push("X"),c+=n.hmtx.aWidth[u],l<r.length-1&&(c+=e.U.getPairAdjustment(n,u,h))}}return o},e.U.P={},e.U.P.moveTo=function(n,r,a){n.cmds.push("M"),n.crds.push(r,a)},e.U.P.lineTo=function(n,r,a){n.cmds.push("L"),n.crds.push(r,a)},e.U.P.curveTo=function(n,r,a,o,c,l,u){n.cmds.push("C"),n.crds.push(r,a,o,c,l,u)},e.U.P.qcurveTo=function(n,r,a,o,c){n.cmds.push("Q"),n.crds.push(r,a,o,c)},e.U.P.closePath=function(n){n.cmds.push("Z")},e.U._drawCFF=function(n,r,a,o,c){for(var l=r.stack,u=r.nStems,h=r.haveWidth,f=r.width,d=r.open,p=0,m=r.x,v=r.y,y=0,x=0,b=0,w=0,T=0,R=0,M=0,C=0,H=0,S=0,F={val:0,size:0};p<n.length;){e.CFF.getCharString(n,p,F);var g=F.val;if(p+=F.size,g=="o1"||g=="o18")l.length%2!=0&&!h&&(f=l.shift()+o.nominalWidthX),u+=l.length>>1,l.length=0,h=!0;else if(g=="o3"||g=="o23")l.length%2!=0&&!h&&(f=l.shift()+o.nominalWidthX),u+=l.length>>1,l.length=0,h=!0;else if(g=="o4")l.length>1&&!h&&(f=l.shift()+o.nominalWidthX,h=!0),d&&e.U.P.closePath(c),v+=l.pop(),e.U.P.moveTo(c,m,v),d=!0;else if(g=="o5")for(;l.length>0;)m+=l.shift(),v+=l.shift(),e.U.P.lineTo(c,m,v);else if(g=="o6"||g=="o7")for(var L=l.length,B=g=="o6",N=0;N<L;N++){var j=l.shift();B?m+=j:v+=j,B=!B,e.U.P.lineTo(c,m,v)}else if(g=="o8"||g=="o24"){L=l.length;for(var Y=0;Y+6<=L;)y=m+l.shift(),x=v+l.shift(),b=y+l.shift(),w=x+l.shift(),m=b+l.shift(),v=w+l.shift(),e.U.P.curveTo(c,y,x,b,w,m,v),Y+=6;g=="o24"&&(m+=l.shift(),v+=l.shift(),e.U.P.lineTo(c,m,v))}else{if(g=="o11")break;if(g=="o1234"||g=="o1235"||g=="o1236"||g=="o1237")g=="o1234"&&(x=v,b=(y=m+l.shift())+l.shift(),S=w=x+l.shift(),R=w,C=v,m=(M=(T=(H=b+l.shift())+l.shift())+l.shift())+l.shift(),e.U.P.curveTo(c,y,x,b,w,H,S),e.U.P.curveTo(c,T,R,M,C,m,v)),g=="o1235"&&(y=m+l.shift(),x=v+l.shift(),b=y+l.shift(),w=x+l.shift(),H=b+l.shift(),S=w+l.shift(),T=H+l.shift(),R=S+l.shift(),M=T+l.shift(),C=R+l.shift(),m=M+l.shift(),v=C+l.shift(),l.shift(),e.U.P.curveTo(c,y,x,b,w,H,S),e.U.P.curveTo(c,T,R,M,C,m,v)),g=="o1236"&&(y=m+l.shift(),x=v+l.shift(),b=y+l.shift(),S=w=x+l.shift(),R=w,M=(T=(H=b+l.shift())+l.shift())+l.shift(),C=R+l.shift(),m=M+l.shift(),e.U.P.curveTo(c,y,x,b,w,H,S),e.U.P.curveTo(c,T,R,M,C,m,v)),g=="o1237"&&(y=m+l.shift(),x=v+l.shift(),b=y+l.shift(),w=x+l.shift(),H=b+l.shift(),S=w+l.shift(),T=H+l.shift(),R=S+l.shift(),M=T+l.shift(),C=R+l.shift(),Math.abs(M-m)>Math.abs(C-v)?m=M+l.shift():v=C+l.shift(),e.U.P.curveTo(c,y,x,b,w,H,S),e.U.P.curveTo(c,T,R,M,C,m,v));else if(g=="o14"){if(l.length>0&&!h&&(f=l.shift()+a.nominalWidthX,h=!0),l.length==4){var re=l.shift(),D=l.shift(),I=l.shift(),P=l.shift(),k=e.CFF.glyphBySE(a,I),V=e.CFF.glyphBySE(a,P);e.U._drawCFF(a.CharStrings[k],r,a,o,c),r.x=re,r.y=D,e.U._drawCFF(a.CharStrings[V],r,a,o,c)}d&&(e.U.P.closePath(c),d=!1)}else if(g=="o19"||g=="o20")l.length%2!=0&&!h&&(f=l.shift()+o.nominalWidthX),u+=l.length>>1,l.length=0,h=!0,p+=u+7>>3;else if(g=="o21")l.length>2&&!h&&(f=l.shift()+o.nominalWidthX,h=!0),v+=l.pop(),m+=l.pop(),d&&e.U.P.closePath(c),e.U.P.moveTo(c,m,v),d=!0;else if(g=="o22")l.length>1&&!h&&(f=l.shift()+o.nominalWidthX,h=!0),m+=l.pop(),d&&e.U.P.closePath(c),e.U.P.moveTo(c,m,v),d=!0;else if(g=="o25"){for(;l.length>6;)m+=l.shift(),v+=l.shift(),e.U.P.lineTo(c,m,v);y=m+l.shift(),x=v+l.shift(),b=y+l.shift(),w=x+l.shift(),m=b+l.shift(),v=w+l.shift(),e.U.P.curveTo(c,y,x,b,w,m,v)}else if(g=="o26")for(l.length%2&&(m+=l.shift());l.length>0;)y=m,x=v+l.shift(),m=b=y+l.shift(),v=(w=x+l.shift())+l.shift(),e.U.P.curveTo(c,y,x,b,w,m,v);else if(g=="o27")for(l.length%2&&(v+=l.shift());l.length>0;)x=v,b=(y=m+l.shift())+l.shift(),w=x+l.shift(),m=b+l.shift(),v=w,e.U.P.curveTo(c,y,x,b,w,m,v);else if(g=="o10"||g=="o29"){var te=g=="o10"?o:a;if(l.length==0)console.debug("error: empty stack");else{var Z=l.pop(),ne=te.Subrs[Z+te.Bias];r.x=m,r.y=v,r.nStems=u,r.haveWidth=h,r.width=f,r.open=d,e.U._drawCFF(ne,r,a,o,c),m=r.x,v=r.y,u=r.nStems,h=r.haveWidth,f=r.width,d=r.open}}else if(g=="o30"||g=="o31"){var $=l.length,ie=(Y=0,g=="o31");for(Y+=$-(L=-3&$);Y<L;)ie?(x=v,b=(y=m+l.shift())+l.shift(),v=(w=x+l.shift())+l.shift(),L-Y==5?(m=b+l.shift(),Y++):m=b,ie=!1):(y=m,x=v+l.shift(),b=y+l.shift(),w=x+l.shift(),m=b+l.shift(),L-Y==5?(v=w+l.shift(),Y++):v=w,ie=!0),e.U.P.curveTo(c,y,x,b,w,m,v),Y+=4}else{if((g+"").charAt(0)=="o")throw console.debug("Unknown operation: "+g,n),g;l.push(g)}}}r.x=m,r.y=v,r.nStems=u,r.haveWidth=h,r.width=f,r.open=d};var t=e,i={Typr:t};return s.Typr=t,s.default=i,Object.defineProperty(s,"__esModule",{value:!0}),s})({}).Typr}function b0(){return(function(s){var e=Uint8Array,t=Uint16Array,i=Uint32Array,n=new e([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),r=new e([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),a=new e([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),o=function(g,L){for(var B=new t(31),N=0;N<31;++N)B[N]=L+=1<<g[N-1];var j=new i(B[30]);for(N=1;N<30;++N)for(var Y=B[N];Y<B[N+1];++Y)j[Y]=Y-B[N]<<5|N;return[B,j]},c=o(n,2),l=c[0],u=c[1];l[28]=258,u[258]=28;for(var h=o(r,0)[0],f=new t(32768),d=0;d<32768;++d){var p=(43690&d)>>>1|(21845&d)<<1;p=(61680&(p=(52428&p)>>>2|(13107&p)<<2))>>>4|(3855&p)<<4,f[d]=((65280&p)>>>8|(255&p)<<8)>>>1}var m=function(g,L,B){for(var N=g.length,j=0,Y=new t(L);j<N;++j)++Y[g[j]-1];var re,D=new t(L);for(j=0;j<L;++j)D[j]=D[j-1]+Y[j-1]<<1;if(B){re=new t(1<<L);var I=15-L;for(j=0;j<N;++j)if(g[j])for(var P=j<<4|g[j],k=L-g[j],V=D[g[j]-1]++<<k,te=V|(1<<k)-1;V<=te;++V)re[f[V]>>>I]=P}else for(re=new t(N),j=0;j<N;++j)g[j]&&(re[j]=f[D[g[j]-1]++]>>>15-g[j]);return re},v=new e(288);for(d=0;d<144;++d)v[d]=8;for(d=144;d<256;++d)v[d]=9;for(d=256;d<280;++d)v[d]=7;for(d=280;d<288;++d)v[d]=8;var y=new e(32);for(d=0;d<32;++d)y[d]=5;var x=m(v,9,1),b=m(y,5,1),w=function(g){for(var L=g[0],B=1;B<g.length;++B)g[B]>L&&(L=g[B]);return L},T=function(g,L,B){var N=L/8|0;return(g[N]|g[N+1]<<8)>>(7&L)&B},R=function(g,L){var B=L/8|0;return(g[B]|g[B+1]<<8|g[B+2]<<16)>>(7&L)},M=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],C=function(g,L,B){var N=new Error(L||M[g]);if(N.code=g,Error.captureStackTrace&&Error.captureStackTrace(N,C),!B)throw N;return N},H=function(g,L,B){var N=g.length;if(!N||B&&!B.l&&N<5)return L||new e(0);var j=!L||B,Y=!B||B.i;B||(B={}),L||(L=new e(3*N));var re,D=function(de){var we=L.length;if(de>we){var be=new e(Math.max(2*we,de));be.set(L),L=be}},I=B.f||0,P=B.p||0,k=B.b||0,V=B.l,te=B.d,Z=B.m,ne=B.n,$=8*N;do{if(!V){B.f=I=T(g,P,1);var ie=T(g,P+1,3);if(P+=3,!ie){var oe=g[(G=((re=P)/8|0)+(7&re&&1)+4)-4]|g[G-3]<<8,he=G+oe;if(he>N){Y&&C(0);break}j&&D(k+oe),L.set(g.subarray(G,he),k),B.b=k+=oe,B.p=P=8*he;continue}if(ie==1)V=x,te=b,Z=9,ne=5;else if(ie==2){var ce=T(g,P,31)+257,_=T(g,P+10,15)+4,K=ce+T(g,P+5,31)+1;P+=14;for(var q=new e(K),A=new e(19),E=0;E<_;++E)A[a[E]]=T(g,P+3*E,7);P+=3*_;var U=w(A),W=(1<<U)-1,J=m(A,U,1);for(E=0;E<K;){var G,X=J[T(g,P,W)];if(P+=15&X,(G=X>>>4)<16)q[E++]=G;else{var O=0,z=0;for(G==16?(z=3+T(g,P,3),P+=2,O=q[E-1]):G==17?(z=3+T(g,P,7),P+=3):G==18&&(z=11+T(g,P,127),P+=7);z--;)q[E++]=O}}var ee=q.subarray(0,ce),Q=q.subarray(ce);Z=w(ee),ne=w(Q),V=m(ee,Z,1),te=m(Q,ne,1)}else C(1);if(P>$){Y&&C(0);break}}j&&D(k+131072);for(var ae=(1<<Z)-1,le=(1<<ne)-1,ue=P;;ue=P){var _e=(O=V[R(g,P)&ae])>>>4;if((P+=15&O)>$){Y&&C(0);break}if(O||C(2),_e<256)L[k++]=_e;else{if(_e==256){ue=P,V=null;break}var Ae=_e-254;if(_e>264){var ve=n[E=_e-257];Ae=T(g,P,(1<<ve)-1)+l[E],P+=ve}var Fe=te[R(g,P)&le],Be=Fe>>>4;if(Fe||C(3),P+=15&Fe,Q=h[Be],Be>3&&(ve=r[Be],Q+=R(g,P)&(1<<ve)-1,P+=ve),P>$){Y&&C(0);break}j&&D(k+131072);for(var xe=k+Ae;k<xe;k+=4)L[k]=L[k-Q],L[k+1]=L[k+1-Q],L[k+2]=L[k+2-Q],L[k+3]=L[k+3-Q];k=xe}}B.l=V,B.p=ue,B.b=k,V&&(I=1,B.m=Z,B.d=te,B.n=ne)}while(!I);return k==L.length?L:(function(de,we,be){(we==null||we<0)&&(we=0),(be==null||be>de.length)&&(be=de.length);var Ie=new(de instanceof t?t:de instanceof i?i:e)(be-we);return Ie.set(de.subarray(we,be)),Ie})(L,0,k)},S=new e(0),F=typeof TextDecoder<"u"&&new TextDecoder;try{F.decode(S,{stream:!0})}catch{}return s.convert_streams=function(g){var L=new DataView(g),B=0;function N(){var ce=L.getUint16(B);return B+=2,ce}function j(){var ce=L.getUint32(B);return B+=4,ce}function Y(ce){oe.setUint16(he,ce),he+=2}function re(ce){oe.setUint32(he,ce),he+=4}for(var D={signature:j(),flavor:j(),length:j(),numTables:N(),reserved:N(),totalSfntSize:j(),majorVersion:N(),minorVersion:N(),metaOffset:j(),metaLength:j(),metaOrigLength:j(),privOffset:j(),privLength:j()},I=0;Math.pow(2,I)<=D.numTables;)I++;I--;for(var P=16*Math.pow(2,I),k=16*D.numTables-P,V=12,te=[],Z=0;Z<D.numTables;Z++)te.push({tag:j(),offset:j(),compLength:j(),origLength:j(),origChecksum:j()}),V+=16;var ne,$=new Uint8Array(12+16*te.length+te.reduce((function(ce,_){return ce+_.origLength+4}),0)),ie=$.buffer,oe=new DataView(ie),he=0;return re(D.flavor),Y(D.numTables),Y(P),Y(I),Y(k),te.forEach((function(ce){re(ce.tag),re(ce.origChecksum),re(V),re(ce.origLength),ce.outOffset=V,(V+=ce.origLength)%4!=0&&(V+=4-V%4)})),te.forEach((function(ce){var _,K=g.slice(ce.offset,ce.offset+ce.compLength);if(ce.compLength!=ce.origLength){var q=new Uint8Array(ce.origLength);_=new Uint8Array(K,2),H(_,q)}else q=new Uint8Array(K);$.set(q,ce.outOffset);var A=0;(V=ce.outOffset+ce.origLength)%4!=0&&(A=4-V%4),$.set(new Uint8Array(A).buffer,ce.outOffset+ce.origLength),ne=V+A})),ie.slice(0,ne)},Object.defineProperty(s,"__esModule",{value:!0}),s})({}).convert_streams}function S0(s,e){let t={M:2,L:2,Q:4,C:6,Z:0},i={C:"18g,ca,368,1kz",D:"17k,6,2,2+4,5+c,2+6,2+1,10+1,9+f,j+11,2+1,a,2,2+1,15+2,3,j+2,6+3,2+8,2,2,2+1,w+a,4+e,3+3,2,3+2,3+5,23+w,2f+4,3,2+9,2,b,2+3,3,1k+9,6+1,3+1,2+2,2+d,30g,p+y,1,1+1g,f+x,2,sd2+1d,jf3+4,f+3,2+4,2+2,b+3,42,2,4+2,2+1,2,3,t+1,9f+w,2,el+2,2+g,d+2,2l,2+1,5,3+1,2+1,2,3,6,16wm+1v",R:"17m+3,2,2,6+3,m,15+2,2+2,h+h,13,3+8,2,2,3+1,2,p+1,x,5+4,5,a,2,2,3,u,c+2,g+1,5,2+1,4+1,5j,6+1,2,b,2+2,f,2+1,1s+2,2,3+1,7,1ez0,2,2+1,4+4,b,4,3,b,42,2+2,4,3,2+1,2,o+3,ae,ep,x,2o+2,3+1,3,5+1,6",L:"x9u,jff,a,fd,jv",T:"4t,gj+33,7o+4,1+1,7c+18,2,2+1,2+1,2,21+a,2,1b+k,h,2u+6,3+5,3+1,2+3,y,2,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,3,7,6+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+d,1,1+1,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,ek,3+1,r+4,1e+4,6+5,2p+c,1+3,1,1+2,1+b,2db+2,3y,2p+v,ff+3,30+1,n9x,1+2,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,5s,6y+2,ea,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+9,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2,2b+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,470+8,at4+4,1o+6,t5,1s+3,2a,f5l+1,2+3,43o+2,a+7,1+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,1,gzau,v+2n,3l+6n"},n=1,r=2,a=4,o=8,c=16,l=32,u;function h(M){if(!u){let C={R:r,L:n,D:a,C:c,U:l,T:o};u=new Map;for(let H in i){let S=0;i[H].split(",").forEach(F=>{let[g,L]=F.split("+");g=parseInt(g,36),L=L?parseInt(L,36):0,u.set(S+=g,C[H]);for(let B=L;B--;)u.set(++S,C[H])})}}return u.get(M)||l}let f=1,d=2,p=3,m=4,v=[null,"isol","init","fina","medi"];function y(M){let C=new Uint8Array(M.length),H=l,S=f,F=-1;for(let g=0;g<M.length;g++){let L=M.codePointAt(g),B=h(L)|0,N=f;B&o||(H&(n|a|c)?B&(r|a|c)?(N=p,(S===f||S===p)&&C[F]++):B&(n|l)&&(S===d||S===m)&&C[F]--:H&(r|l)&&(S===d||S===m)&&C[F]--,S=C[g]=N,H=B,F=g,L>65535&&g++)}return C}function x(M,C){let H=[];for(let F=0;F<C.length;F++){let g=C.codePointAt(F);g>65535&&F++,H.push(s.U.codeToGlyph(M,g))}let S=M.GSUB;if(S){let{lookupList:F,featureList:g}=S,L,B=/^(rlig|liga|mset|isol|init|fina|medi|half|pres|blws|ccmp)$/,N=[];g.forEach(j=>{if(B.test(j.tag))for(let Y=0;Y<j.tab.length;Y++){if(N[j.tab[Y]])continue;N[j.tab[Y]]=!0;let re=F[j.tab[Y]],D=/^(isol|init|fina|medi)$/.test(j.tag);D&&!L&&(L=y(C));for(let I=0;I<H.length;I++)(!L||!D||v[L[I]]===j.tag)&&s.U._applySubs(H,I,re,F)}})}return H}function b(M,C){let H=new Int16Array(C.length*3),S=0;for(;S<C.length;S++){let B=C[S];if(B===-1)continue;H[S*3+2]=M.hmtx.aWidth[B];let N=M.GPOS;if(N){let j=N.lookupList;for(let Y=0;Y<j.length;Y++){let re=j[Y];for(let D=0;D<re.tabs.length;D++){let I=re.tabs[D];if(re.ltype===1){if(s._lctf.coverageIndex(I.coverage,B)!==-1&&I.pos){L(I.pos,S);break}}else if(re.ltype===2){let P=null,k=F();if(k!==-1){let V=s._lctf.coverageIndex(I.coverage,C[k]);if(V!==-1){if(I.fmt===1){let te=I.pairsets[V];for(let Z=0;Z<te.length;Z++)te[Z].gid2===B&&(P=te[Z])}else if(I.fmt===2){let te=s.U._getGlyphClass(C[k],I.classDef1),Z=s.U._getGlyphClass(B,I.classDef2);P=I.matrix[te][Z]}if(P){P.val1&&L(P.val1,k),P.val2&&L(P.val2,S);break}}}}else if(re.ltype===4){let P=s._lctf.coverageIndex(I.markCoverage,B);if(P!==-1){let k=F(g),V=k===-1?-1:s._lctf.coverageIndex(I.baseCoverage,C[k]);if(V!==-1){let te=I.markArray[P],Z=I.baseArray[V][te.markClass];H[S*3]=Z.x-te.x+H[k*3]-H[k*3+2],H[S*3+1]=Z.y-te.y+H[k*3+1];break}}}else if(re.ltype===6){let P=s._lctf.coverageIndex(I.mark1Coverage,B);if(P!==-1){let k=F();if(k!==-1){let V=C[k];if(w(M,V)===3){let te=s._lctf.coverageIndex(I.mark2Coverage,V);if(te!==-1){let Z=I.mark1Array[P],ne=I.mark2Array[te][Z.markClass];H[S*3]=ne.x-Z.x+H[k*3]-H[k*3+2],H[S*3+1]=ne.y-Z.y+H[k*3+1];break}}}}}}}}else if(M.kern&&!M.cff){let j=F();if(j!==-1){let Y=M.kern.glyph1.indexOf(C[j]);if(Y!==-1){let re=M.kern.rval[Y].glyph2.indexOf(B);re!==-1&&(H[j*3+2]+=M.kern.rval[Y].vals[re])}}}}return H;function F(B){for(let N=S-1;N>=0;N--)if(C[N]!==-1&&(!B||B(C[N])))return N;return-1}function g(B){return w(M,B)===1}function L(B,N){for(let j=0;j<3;j++)H[N*3+j]+=B[j]||0}}function w(M,C){let H=M.GDEF&&M.GDEF.glyphClassDef;return H?s.U._getGlyphClass(C,H):0}function T(...M){for(let C=0;C<M.length;C++)if(typeof M[C]=="number")return M[C]}function R(M){let C=Object.create(null),H=M["OS/2"],S=M.hhea,F=M.head.unitsPerEm,g=T(H&&H.sTypoAscender,S&&S.ascender,F),L={unitsPerEm:F,ascender:g,descender:T(H&&H.sTypoDescender,S&&S.descender,0),capHeight:T(H&&H.sCapHeight,g),xHeight:T(H&&H.sxHeight,g),lineGap:T(H&&H.sTypoLineGap,S&&S.lineGap),supportsCodePoint(B){return s.U.codeToGlyph(M,B)>0},forEachGlyph(B,N,j,Y){let re=0,D=1/L.unitsPerEm*N,I=x(M,B),P=0,k=b(M,I);return I.forEach((V,te)=>{if(V!==-1){let Z=C[V];if(!Z){let{cmds:ne,crds:$}=s.U.glyphToPath(M,V),ie="",oe=0;for(let q=0,A=ne.length;q<A;q++){let E=t[ne[q]];ie+=ne[q];for(let U=1;U<=E;U++)ie+=(U>1?",":"")+$[oe++]}let he,ce,_,K;if($.length){he=ce=1/0,_=K=-1/0;for(let q=0,A=$.length;q<A;q+=2){let E=$[q],U=$[q+1];E<he&&(he=E),U<ce&&(ce=U),E>_&&(_=E),U>K&&(K=U)}}else he=_=ce=K=0;Z=C[V]={index:V,advanceWidth:M.hmtx.aWidth[V],xMin:he,yMin:ce,xMax:_,yMax:K,path:ie}}Y.call(null,Z,re+k[te*3]*D,k[te*3+1]*D,P),re+=k[te*3+2]*D,j&&(re+=j*N)}P+=B.codePointAt(P)>65535?2:1}),re}};return L}return function(C){let H=new Uint8Array(C,0,4),S=s._bin.readASCII(H,0,4);if(S==="wOFF")C=e(C);else if(S==="wOF2")throw new Error("woff2 fonts not supported");return R(s.parse(C)[0])}}var w0=qn({name:"Typr Font Parser",dependencies:[x0,b0,S0],init(s,e,t){let i=s(),n=e();return t(i,n)}});function E0(){return(function(s){var e=function(){this.buckets=new Map};e.prototype.add=function(b){var w=b>>5;this.buckets.set(w,(this.buckets.get(w)||0)|1<<(31&b))},e.prototype.has=function(b){var w=this.buckets.get(b>>5);return w!==void 0&&(w&1<<(31&b))!=0},e.prototype.serialize=function(){var b=[];return this.buckets.forEach((function(w,T){b.push((+T).toString(36)+":"+w.toString(36))})),b.join(",")},e.prototype.deserialize=function(b){var w=this;this.buckets.clear(),b.split(",").forEach((function(T){var R=T.split(":");w.buckets.set(parseInt(R[0],36),parseInt(R[1],36))}))};var t=Math.pow(2,8),i=t-1,n=~i;function r(b){var w=(function(R){return R&n})(b).toString(16),T=(function(R){return(R&n)+t-1})(b).toString(16);return"codepoint-index/plane"+(b>>16)+"/"+w+"-"+T+".json"}function a(b,w){var T=b&i,R=w.codePointAt(T/6|0);return((R=(R||48)-48)&1<<T%6)!=0}function o(b,w){var T;(T=b,T.replace(/U\+/gi,"").replace(/^,+|,+$/g,"").split(/,+/).map((function(R){return R.split("-").map((function(M){return parseInt(M.trim(),16)}))}))).forEach((function(R){var M=R[0],C=R[1];C===void 0&&(C=M),w(M,C)}))}function c(b,w){o(b,(function(T,R){for(var M=T;M<=R;M++)w(M)}))}var l={},u={},h=new WeakMap,f="https://cdn.jsdelivr.net/gh/lojjic/unicode-font-resolver@v1.0.1/packages/data";function d(b){var w=h.get(b);return w||(w=new e,c(b.ranges,(function(T){return w.add(T)})),h.set(b,w)),w}var p,m=new Map;function v(b,w,T){return b[w]?w:b[T]?T:(function(R){for(var M in R)return M})(b)}function y(b,w){var T=w;if(!b.includes(T)){T=1/0;for(var R=0;R<b.length;R++)Math.abs(b[R]-w)<Math.abs(T-w)&&(T=b[R])}return T}function x(b){return p||(p=new Set,c("9-D,20,85,A0,1680,2000-200A,2028-202F,205F,3000",(function(w){p.add(w)}))),p.has(b)}return s.CodePointSet=e,s.clearCache=function(){l={},u={}},s.getFontsForString=function(b,w){w===void 0&&(w={});var T,R=w.lang;R===void 0&&(R=/\p{Script=Hangul}/u.test(T=b)?"ko":/\p{Script=Hiragana}|\p{Script=Katakana}/u.test(T)?"ja":"en");var M=w.category;M===void 0&&(M="sans-serif");var C=w.style;C===void 0&&(C="normal");var H=w.weight;H===void 0&&(H=400);var S=(w.dataUrl||f).replace(/\/$/g,""),F=new Map,g=new Uint8Array(b.length),L={},B={},N=new Array(b.length),j=new Map,Y=!1;function re(P){var k=m.get(P);return k||(k=fetch(S+"/"+P).then((function(V){if(!V.ok)throw new Error(V.statusText);return V.json().then((function(te){if(!Array.isArray(te)||te[0]!==1)throw new Error("Incorrect schema version; need 1, got "+te[0]);return te[1]}))})).catch((function(V){if(S!==f)return Y||(console.error('unicode-font-resolver: Failed loading from dataUrl "'+S+'", trying default CDN. '+V.message),Y=!0),S=f,m.delete(P),re(P);throw V})),m.set(P,k)),k}for(var D=function(P){var k=b.codePointAt(P),V=r(k);N[P]=V,l[V]||j.has(V)||j.set(V,re(V).then((function(te){l[V]=te}))),k>65535&&(P++,I=P)},I=0;I<b.length;I++)D(I);return Promise.all(j.values()).then((function(){j.clear();for(var P=function(V){var te=b.codePointAt(V),Z=null,ne=l[N[V]],$=void 0;for(var ie in ne){var oe=B[ie];if(oe===void 0&&(oe=B[ie]=new RegExp(ie).test(R||"en")),oe){for(var he in $=ie,ne[ie])if(a(te,ne[ie][he])){Z=he;break}break}}if(!Z){e:for(var ce in ne)if(ce!==$){for(var _ in ne[ce])if(a(te,ne[ce][_])){Z=_;break e}}}Z||(console.debug("No font coverage for U+"+te.toString(16)),Z="latin"),N[V]=Z,u[Z]||j.has(Z)||j.set(Z,re("font-meta/"+Z+".json").then((function(K){u[Z]=K}))),te>65535&&(V++,k=V)},k=0;k<b.length;k++)P(k);return Promise.all(j.values())})).then((function(){for(var P,k=null,V=0;V<b.length;V++){var te=b.codePointAt(V);if(k&&(x(te)||d(k).has(te)))g[V]=g[V-1];else{k=u[N[V]];var Z=L[k.id];if(!Z){var ne=k.typeforms,$=v(ne,M,"sans-serif"),ie=v(ne[$],C,"normal"),oe=y((P=ne[$])===null||P===void 0?void 0:P[ie],H);Z=L[k.id]=S+"/font-files/"+k.id+"/"+$+"."+ie+"."+oe+".woff"}var he=F.get(Z);he==null&&(he=F.size,F.set(Z,he)),g[V]=he}te>65535&&(V++,g[V]=g[V-1])}return{fontUrls:Array.from(F.keys()),chars:g}}))},Object.defineProperty(s,"__esModule",{value:!0}),s})({})}function M0(s,e){let t=Object.create(null),i=Object.create(null);function n(a,o,c){let l=u=>{let h=u instanceof Error?u.message:String(u);u=new Error(`Failure loading font ${a}: ${h}`),console.error(u),c(u)};try{let u=new XMLHttpRequest;u.open("get",a,!0),u.responseType="arraybuffer",u.onload=function(){if(u.status>=400||u.status===0)l(new Error(`HTTP ${u.status} ${u.statusText}`.trim()));else{let h;try{h=s(u.response),h.src=a}catch(f){l(f);return}o(h)}},u.onerror=()=>l(new Error("Network error")),u.send()}catch(u){l(u)}}function r(a,o,c){let l=t[a],u={onLoad:o,onError:c};l?o(l):i[a]?i[a].push(u):(i[a]=[u],n(a,h=>{h.src=a,t[a]=h;let f=i[a];delete i[a],f.forEach(d=>d.onLoad(h))},h=>{let f=i[a];delete i[a],f.forEach(d=>d.onError(h))}))}return function(a,o,{lang:c,fonts:l=[],style:u="normal",weight:h="normal",styleRanges:f,unicodeFontsURL:d}={},p){let m=!1;function v(C){m||(m=!0,p&&p(C instanceof Error?C:new Error(""+C)))}let y=new Uint8Array(a.length),x=[];a.length||R();let b=new Map,w=[];if(u!=="italic"&&(u="normal"),typeof h!="number"&&(h=h==="bold"?700:400),l&&!Array.isArray(l)&&(l=[l]),l=l.map(C=>typeof C=="string"?{src:C}:C).filter(C=>!C.lang||C.lang.test(c)).reverse(),l.length){let F=0;(function g(L=0){for(let B=L,N=a.length;B<N;B++){let j=a.codePointAt(B);if((F===1&&x[y[B-1]].supportsCodePoint(j)||B>0&&/\s/.test(a[B]))&&!(f&&f[B]&&f[B].font))y[B]=y[B-1],F===2&&(w[w.length-1][1]=B);else{let Y=!1;if(f&&f[B]&&f[B].font){let re=t[f[B].font];if(!re){r(f[B].font,()=>{g(B)},v);return}if(re.supportsCodePoint(j)){let D=b.get(re);typeof D!="number"&&(D=x.length,x.push(re),b.set(re,D)),y[B]=D,F=1,Y=!0}}if(!Y)for(let re=y[B],D=l.length;re<=D;re++)if(re===D){let I=F===2?w[(w.length||1)-1]:w[w.length]=[B,B];I[1]=B,F=2}else{y[B]=re;let{src:I,unicodeRange:P}=l.find(k=>k.label==="default")||l[0]||{};if(I&&(!P||M(j,P))){let k=t[I];if(!k){r(I,()=>{g(B)},v);return}if(k.supportsCodePoint(j)){let V=b.get(k);typeof V!="number"&&(V=x.length,x.push(k),b.set(k,V)),y[B]=V,F=1;break}}}}j>65535&&B+1<N&&(y[B+1]=y[B],B++,F===2&&(w[w.length-1][1]=B))}T()})()}else w.push([0,a.length-1]),T();function T(){if(w.length){let C=w.map(H=>a.substring(H[0],H[1]+1)).join(`
`);e.getFontsForString(C,{lang:c||void 0,style:u,weight:h,dataUrl:d}).then(({fontUrls:H,chars:S})=>{let F=x.length,g=0;w.forEach(B=>{for(let N=0,j=B[1]-B[0];N<=j;N++)y[B[0]+N]=S[g++]+F;g++});let L=0;H.length?H.forEach((B,N)=>{r(B,j=>{x[N+F]=j,++L===H.length&&R()},v)}):R()},v)}else R()}function R(){m||(m=!0,o({chars:y,fonts:x}))}function M(C,H){for(let S=0;S<H.length;S++){let[F,g=F]=H[S];if(F<=C&&C<=g)return!0}return!1}}}var T0=qn({name:"FontResolver",dependencies:[M0,w0,E0],init(s,e,t){return s(e,t())}});function A0(s,e){let i=/[\u00AD\u034F\u061C\u115F-\u1160\u17B4-\u17B5\u180B-\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFF8]/,n="[^\\S\\u00A0]",r=new RegExp(`${n}|[\\-\\u007C\\u00AD\\u2010\\u2012-\\u2014\\u2027\\u2056\\u2E17\\u2E40]`);function a(m,v){let y=Object.keys(v).map(Number).sort((b,w)=>b-w),x=[];for(let b of m){let w=b.start,T;for(let R of y)if(R<=w)T=v[R];else break;for(let R of y)R>w&&R<=b.end&&(x.push({start:w,end:R-1,fontObj:b.fontObj,fontSize:T}),w=R,T=v[R]);x.push({start:w,end:b.end,fontObj:b.fontObj,fontSize:T})}return x}function o({text:m,lang:v,fonts:y,style:x,weight:b,preResolvedFonts:w,unicodeFontsURL:T,styleRanges:R},M,C){let H=({chars:S,fonts:F})=>{let g,L,B=[];for(let N=0;N<S.length;N++)S[N]!==L?(L=S[N],B.push(g={start:N,end:N,fontObj:F[S[N]]})):g.end=N;M(B)};w?H(w):s(m,H,{lang:v,fonts:y,style:x,weight:b,styleRanges:R,unicodeFontsURL:T},C)}function c({text:m="",font:v,lang:y,sdfGlyphSize:x=64,fontSize:b=400,fontWeight:w=1,fontStyle:T="normal",letterSpacing:R=0,lineHeight:M="normal",maxWidth:C=1/0,direction:H,textAlign:S="left",textIndent:F=0,whiteSpace:g="normal",overflowWrap:L="normal",anchorX:B=0,anchorY:N=0,metricsOnly:j=!1,unicodeFontsURL:Y,preResolvedFonts:re=null,includeCaretPositions:D=!1,chunkedBoundsSize:I=8192,colorRanges:P=null,styleRanges:k=null,sizeRanges:V=null,valignRanges:te=null},Z,ne){let $=f(),ie={fontLoad:0,typesetting:0};m.indexOf("\r")>-1&&(console.info("Typesetter: got text with \\r chars; normalizing to \\n"),m=m.replace(/\r\n/g,`
`).replace(/\r/g,`
`)),b=+b,R=+R,C=+C,M=M||"normal",F=+F,o({text:m,lang:y,style:T,weight:w,fonts:typeof v=="string"?[{src:v}]:v,unicodeFontsURL:Y,preResolvedFonts:re,styleRanges:k},oe=>{ie.fontLoad=f()-$;let he=isFinite(C),ce=null,_=null,K=null,q=null,A=null,E=null,U=null,W=null,J=null,G=0,X=0,O=g!=="nowrap",z=new Map,ee=f(),Q=F,ae=0,le=new d,ue=[le],_e=null;if(te){let de=Object.keys(te).map(Number).sort((Ie,Te)=>Ie-Te);_e=new Array(m.length).fill(null);let we=null,be=0;for(let Ie=0;Ie<m.length;Ie++){for(;be<de.length&&de[be]<=Ie;)we=te[de[be++]];_e[Ie]=we}}(V?a(oe,V):oe).forEach(de=>{let{fontObj:we}=de,{ascender:be,descender:Ie,unitsPerEm:Te,lineGap:Ce,capHeight:Pe,xHeight:$t}=we,We=de.fontSize||b,yt=V?`${we.src}:${We}`:we,Xe=z.get(yt);if(!Xe){let Ue=We/Te,De=M==="normal"?(be-Ie+Ce)*Ue:M*We,Le=(De-(be-Ie)*Ue)/2,qe=Math.min(De,(be-Ie)*Ue),Ve=(be+Ie)/2*Ue+qe/2;Xe={index:z.size,src:we.src,fontObj:we,fontSizeMult:Ue,unitsPerEm:Te,ascender:be*Ue,descender:Ie*Ue,capHeight:Pe*Ue,xHeight:$t*Ue,lineHeight:De,baseline:-Le-be*Ue,caretTop:Ve,caretBottom:Ve-qe},z.set(yt,Xe)}let{fontSizeMult:et}=Xe,dt=m.slice(de.start,de.end+1),Qt,Je;we.forEachGlyph(dt,We,R,(Ue,De,Le,qe)=>{De+=ae,qe+=de.start,Qt=De,Je=Ue;let Ve=m.charAt(qe),Re=Ue.advanceWidth*et,Ke=le.count,Ye;if("isEmpty"in Ue||(Ue.isWhitespace=!!Ve&&new RegExp(n).test(Ve),Ue.canBreakAfter=!!Ve&&r.test(Ve),Ue.isEmpty=Ue.xMin===Ue.xMax||Ue.yMin===Ue.yMax||i.test(Ve)),!Ue.isWhitespace&&!Ue.isEmpty&&X++,O&&he&&!Ue.isWhitespace&&De+Re+Q>C&&Ke){if(le.glyphAt(Ke-1).glyphObj.canBreakAfter)Ye=new d,Q=-De;else for(let ft=Ke;ft--;)if(ft===0&&L==="break-word"){Ye=new d,Q=-De;break}else if(le.glyphAt(ft).glyphObj.canBreakAfter){Ye=le.splitAt(ft+1);let Bt=Ye.glyphAt(0).x;Q-=Bt;for(let en=Ye.count;en--;)Ye.glyphAt(en).x-=Bt;break}Ye&&(le.isSoftWrapped=!0,le=Ye,ue.push(le),G=C)}let Ge=le.glyphAt(le.count);Ge.glyphObj=Ue,Ge.x=De+Q;let je=_e&&_e[qe];Ge.y=Le+(typeof je=="number"?je:0),Ge.width=Re,Ge.charIndex=qe,Ge.fontData=Xe,Ve===`
`&&(le=new d,ue.push(le),Q=-(De+Re+R*We)+F)}),ae=Qt+Je.advanceWidth*et+R*We});let ve=0;ue.forEach(de=>{let we=!0;for(let be=de.count;be--;){let Ie=de.glyphAt(be);we&&!Ie.glyphObj.isWhitespace&&(de.width=Ie.x+Ie.width,de.width>G&&(G=de.width),we=!1);let{lineHeight:Te,capHeight:Ce,xHeight:Pe,baseline:$t,ascender:We,descender:yt}=Ie.fontData;Te>de.lineHeight&&(de.lineHeight=Te);let Xe=$t-de.baseline;Xe<0&&(de.baseline+=Xe,de.cap+=Xe,de.ex+=Xe),de.cap=Math.max(de.cap,de.baseline+Ce),de.ex=Math.max(de.ex,de.baseline+Pe),We>de.ascender&&(de.ascender=We),yt<de.descender&&(de.descender=yt)}de.baseline-=ve,de.cap-=ve,de.ex-=ve,ve+=de.lineHeight});let Fe=0,Be=0;if(B&&(typeof B=="number"?Fe=-B:typeof B=="string"&&(Fe=-G*(B==="left"?0:B==="center"?.5:B==="right"?1:u(B)))),N&&(typeof N=="number"?Be=-N:typeof N=="string"&&(Be=N==="top"?0:N==="top-baseline"?-ue[0].baseline:N==="top-cap"?-ue[0].cap:N==="top-ex"?-ue[0].ex:N==="middle"?ve/2:N==="bottom"?ve:N==="bottom-baseline"?-ue[ue.length-1].baseline:u(N)*ve)),!j){let de=e.getEmbeddingLevels(m,H);ce=new Uint16Array(X),_=new Uint8Array(X),K=new Float32Array(X*2),q={},W=[1/0,1/0,-1/0,-1/0],J=[],D&&(U=new Float32Array(m.length*4)),P&&(A=new Uint8Array(X*3)),V&&(E=new Float32Array(X));let we=0,be=-1,Ie=-1,Te,Ce;if(ue.forEach((Pe,$t)=>{let{count:We,width:yt}=Pe;if(We>0){let Xe=0;for(let De=We;De--&&Pe.glyphAt(De).glyphObj.isWhitespace;)Xe++;let et=0,dt=0;if(S==="center")et=(G-yt)/2;else if(S==="right")et=G-yt;else if(S==="justify"&&Pe.isSoftWrapped){let De=0;for(let Le=We-Xe;Le--;)Pe.glyphAt(Le).glyphObj.isWhitespace&&De++;dt=(G-yt)/De}if(dt||et){let De=0;for(let Le=0;Le<We;Le++){let qe=Pe.glyphAt(Le),Ve=qe.glyphObj;qe.x+=et+De,dt!==0&&Ve.isWhitespace&&Le<We-Xe&&(De+=dt,qe.width+=dt)}}let Qt=e.getReorderSegments(m,de,Pe.glyphAt(0).charIndex,Pe.glyphAt(Pe.count-1).charIndex);for(let De=0;De<Qt.length;De++){let[Le,qe]=Qt[De],Ve=1/0,Re=-1/0;for(let Ke=0;Ke<We;Ke++)if(Pe.glyphAt(Ke).charIndex>=Le){let Ye=Ke,Ge=Ke;for(;Ge<We;Ge++){let je=Pe.glyphAt(Ge);if(je.charIndex>qe)break;Ge<We-Xe&&(Ve=Math.min(Ve,je.x),Re=Math.max(Re,je.x+je.width))}for(let je=Ye;je<Ge;je++){let ft=Pe.glyphAt(je);ft.x=Re-(ft.x+ft.width-Ve)}break}}let Je,Ue=De=>Je=De;for(let De=0;De<We;De++){let Le=Pe.glyphAt(De);Je=Le.glyphObj;let qe=Je.index,Ve=de.levels[Le.charIndex]&1;if(Ve){let Re=e.getMirroredCharacter(m[Le.charIndex]);Re&&Le.fontData.fontObj.forEachGlyph(Re,0,0,Ue)}if(D){let{charIndex:Re,fontData:Ke}=Le,Ye=Le.x+Fe,Ge=Le.x+Le.width+Fe;U[Re*4]=Ve?Ge:Ye,U[Re*4+1]=Ve?Ye:Ge,U[Re*4+2]=Pe.baseline+Ke.caretBottom+Be,U[Re*4+3]=Pe.baseline+Ke.caretTop+Be;let je=Re-be;je>1&&h(U,be,je),be=Re}if(P){let{charIndex:Re}=Le;for(;Re>Ie;)Ie++,P.hasOwnProperty(Ie)&&(Ce=P[Ie])}if(!Je.isWhitespace&&!Je.isEmpty){let Re=we++,{fontSizeMult:Ke,src:Ye,index:Ge}=Le.fontData,je=q[Ye]||(q[Ye]={});je[qe]||(je[qe]={path:Je.path,pathBounds:[Je.xMin,Je.yMin,Je.xMax,Je.yMax]});let ft=Le.x+Fe,Bt=Le.y+Pe.baseline+Be;K[Re*2]=ft,K[Re*2+1]=Bt;let en=ft+Je.xMin*Ke,Bn=Bt+Je.yMin*Ke,tn=ft+Je.xMax*Ke,xn=Bt+Je.yMax*Ke;en<W[0]&&(W[0]=en),Bn<W[1]&&(W[1]=Bn),tn>W[2]&&(W[2]=tn),xn>W[3]&&(W[3]=xn),Re%I===0&&(Te={start:Re,end:Re,rect:[1/0,1/0,-1/0,-1/0]},J.push(Te)),Te.end++;let zt=Te.rect;if(en<zt[0]&&(zt[0]=en),Bn<zt[1]&&(zt[1]=Bn),tn>zt[2]&&(zt[2]=tn),xn>zt[3]&&(zt[3]=xn),ce[Re]=qe,_[Re]=Ge,P){let ci=Re*3;A[ci]=Ce>>16&255,A[ci+1]=Ce>>8&255,A[ci+2]=Ce&255}E&&(E[Re]=Le.fontData.fontSizeMult)}}}}),U){let Pe=m.length-be;Pe>1&&h(U,be,Pe)}}let xe=[];z.forEach(({index:de,src:we,unitsPerEm:be,ascender:Ie,descender:Te,lineHeight:Ce,capHeight:Pe,xHeight:$t})=>{xe[de]={src:we,unitsPerEm:be,ascender:Ie,descender:Te,lineHeight:Ce,capHeight:Pe,xHeight:$t}}),ie.typesetting=f()-ee,Z({glyphIds:ce,glyphFontIndices:_,glyphPositions:K,glyphData:q,fontData:xe,caretPositions:U,glyphColors:A,glyphFontSizeMultipliers:E,chunkedBounds:J,fontSize:b,topBaseline:Be+ue[0].baseline,blockBounds:[Fe,Be-ve,Fe+G,Be],visibleBounds:W,timings:ie})},ne)}function l(m,v,y){c({...m,metricsOnly:!0},x=>{let[b,w,T,R]=x.blockBounds;v({width:T-b,height:R-w})},y)}function u(m){let v=m.match(/^([\d.]+)%$/),y=v?parseFloat(v[1]):NaN;return isNaN(y)?0:y/100}function h(m,v,y){let x=m[v*4],b=m[v*4+1],w=m[v*4+2],T=m[v*4+3],R=(b-x)/y;for(let M=0;M<y;M++){let C=(v+M)*4;m[C]=x+R*M,m[C+1]=x+R*(M+1),m[C+2]=w,m[C+3]=T}}function f(){return(self.performance||Date).now()}function d(){this.data=[]}let p=["glyphObj","x","y","width","charIndex","fontData"];return d.prototype={width:0,lineHeight:0,baseline:0,cap:0,ex:0,ascender:0,descender:0,isSoftWrapped:!1,get count(){return Math.ceil(this.data.length/p.length)},glyphAt(m){let v=d.flyweight;return v.data=this.data,v.index=m,v},splitAt(m){let v=new d;return v.data=this.data.splice(m*p.length),v}},d.flyweight=p.reduce((m,v,y,x)=>(Object.defineProperty(m,v,{get(){return this.data[this.index*p.length+y]},set(b){this.data[this.index*p.length+y]=b}}),m),{data:null,index:0}),{typeset:c,measure:l}}var Zn=()=>(self.performance||Date).now(),Vs=ac(),ju;function C0(s,e,t,i,n,r,a,o,c,l,u=!0){return u?R0(s,e,t,i,n,r,a,o,c,l).then(null,h=>(ju||(console.warn("WebGL SDF generation failed, falling back to JS",h),ju=!0),Ju(s,e,t,i,n,r,a,o,c,l))):Ju(s,e,t,i,n,r,a,o,c,l)}var zs=[],I0=5,dc=0;function ih(){let s=Zn();for(;zs.length&&Zn()-s<I0;)zs.shift()();dc=zs.length?setTimeout(ih,0):0}var R0=(...s)=>new Promise((e,t)=>{zs.push(()=>{let i=Zn();try{Vs.webgl.generateIntoCanvas(...s),e({timing:Zn()-i})}catch(n){t(n)}}),dc||(dc=setTimeout(ih,0))}),P0=4,D0=2e3,Zu={},L0=0;function Ju(s,e,t,i,n,r,a,o,c,l){let u="TroikaTextSDFGenerator_JS_"+L0++%P0,h=Zu[u];return h||(h=Zu[u]={workerModule:qn({name:u,workerId:u,dependencies:[ac,Zn],init(f,d){let p=f().javascript.generate;return function(...m){let v=d();return{textureData:p(...m),timing:d()-v}}},getTransferables(f){return[f.textureData.buffer]}}),requests:0,idleTimer:null}),h.requests++,clearTimeout(h.idleTimer),h.workerModule(s,e,t,i,n,r).then(({textureData:f,timing:d})=>{let p=Zn(),m=new Uint8Array(f.length*4);for(let v=0;v<f.length;v++)m[v*4+l]=f[v];return Vs.webglUtils.renderImageData(a,m,o,c,s,e,1<<3-l),d+=Zn()-p,--h.requests===0&&(h.idleTimer=setTimeout(()=>{Gu(u)},D0)),{timing:d}})}function N0(s){s._warm||(Vs.webgl.isSupported(s),s._warm=!0)}var U0=Vs.webglUtils.resizeWebGLCanvasWithoutClearing,jn={defaultFontURL:null,unicodeFontsURL:null,sdfGlyphSize:64,sdfMargin:1/16,sdfExponent:9,textureWidth:2048,useWorker:!0},lc=new Ee,O0=!1;function Ci(){return(self.performance||Date).now()}var Ku=Object.create(null);function pc(s,e){O0=!0,s=F0({},s);let t=Ci(),{defaultFontURL:i}=jn,n=[];if(i&&n.push({label:"system",src:Fs(i)}),s.font&&n.push({label:"default",src:Fs(s.font)}),typeof s.text<"u"?s.text=""+s.text:s.text="",s.sdfGlyphSize=s.sdfGlyphSize||jn.sdfGlyphSize,s.unicodeFontsURL=s.unicodeFontsURL||jn.unicodeFontsURL,s.styleRanges){s.colorRanges={0:lc.set(s.color).getHex()};for(let[p,m]of Object.entries(s.styleRanges)){if(m===null&&(m={color:null,font:null,size:null,valign:null},s.styleRanges[p]=m),m.color!==void 0&&m.color!==null){let v=m.color;typeof v!="number"&&(v=lc.set(v).getHex()),s.colorRanges[p]=v}else m.color===null&&(s.colorRanges[p]=lc.set(s.color).getHex());if(m.font){let v=Fs(m.font);s.styleRanges[p].font=v,n.map(y=>y.src).indexOf(v)===-1&&n.push({label:"style",src:v})}else m.font===null&&s.font&&(s.styleRanges[p].font=Fs(s.font));if(m.size!==void 0&&m.size!==null){let v=+m.size;!isNaN(v)&&v>0&&(s.sizeRanges||(s.sizeRanges={}),s.sizeRanges[p]=v)}else m.size===null&&(s.sizeRanges||(s.sizeRanges={}),s.sizeRanges[p]=s.fontSize);m.valign!==void 0&&(s.valignRanges||(s.valignRanges={}),s.valignRanges[p]=m.valign)}}s.font=n,Object.freeze(s);let{textureWidth:r,sdfExponent:a}=jn,{sdfGlyphSize:o}=s,c=r/o*4,l=Ku[o];if(!l){let p=document.createElement("canvas");p.width=r,p.height=o*256/c,l=Ku[o]={glyphCount:0,sdfGlyphSize:o,sdfCanvas:p,sdfTexture:new ln(p,void 0,void 0,void 0,dr,dr),contextLost:!1,glyphsByFont:new Map},l.sdfTexture.generateMipmaps=!1,k0(l)}let{sdfTexture:u,sdfCanvas:h}=l;(jn.useWorker?ah:z0)(s).then(p=>{let{glyphIds:m,glyphFontIndices:v,fontData:y,glyphPositions:x,fontSize:b,glyphFontSizeMultipliers:w,timings:T}=p,R=[],M=new Float32Array(m.length*4),C=0,H=0,S=Ci(),F=y.map(j=>{let Y=l.glyphsByFont.get(j.src);return Y||l.glyphsByFont.set(j.src,Y=new Map),Y});m.forEach((j,Y)=>{let re=v[Y],{src:D,unitsPerEm:I}=y[re],P=F[re].get(j);if(!P){let{path:ne,pathBounds:$}=p.glyphData[D][j],ie=Math.max($[2]-$[0],$[3]-$[1])/o*(jn.sdfMargin*o+.5),oe=l.glyphCount++,he=[$[0]-ie,$[1]-ie,$[2]+ie,$[3]+ie];F[re].set(j,P={path:ne,atlasIndex:oe,sdfViewBox:he}),R.push(P)}let{sdfViewBox:k}=P,V=x[H++],te=x[H++],Z=w?w[Y]:b/I;M[C++]=V+k[0]*Z,M[C++]=te+k[1]*Z,M[C++]=V+k[2]*Z,M[C++]=te+k[3]*Z,m[Y]=P.atlasIndex}),T.quads=(T.quads||0)+(Ci()-S);let g=Ci();T.sdf={};let L=h.height,B=Math.ceil(l.glyphCount/c),N=Math.pow(2,Math.ceil(Math.log2(B*o)));N>L&&(console.info(`Increasing SDF texture size ${L}->${N}`),U0(h,r,N),u.dispose()),Promise.all(R.map(j=>rh(j,l,s.gpuAccelerateSDF).then(({timing:Y})=>{T.sdf[j.atlasIndex]=Y}))).then(()=>{R.length&&!l.contextLost&&(sh(l),u.needsUpdate=!0),T.sdfTotal=Ci()-g,T.total=Ci()-t,e(Object.freeze({parameters:s,sdfTexture:u,sdfGlyphSize:o,sdfExponent:a,glyphBounds:M,glyphAtlasIndices:m,glyphColors:p.glyphColors,caretPositions:p.caretPositions,chunkedBounds:p.chunkedBounds,ascender:p.ascender,descender:p.descender,lineHeight:p.lineHeight,capHeight:p.capHeight,xHeight:p.xHeight,topBaseline:p.topBaseline,blockBounds:p.blockBounds,visibleBounds:p.visibleBounds,timings:p.timings}))},d)},d);function d(p){e(null,p)}Promise.resolve().then(()=>{l.contextLost||N0(h)})}function rh({path:s,atlasIndex:e,sdfViewBox:t},{sdfGlyphSize:i,sdfCanvas:n,contextLost:r},a){if(r)return Promise.resolve({timing:-1});let{textureWidth:o,sdfExponent:c}=jn,l=Math.max(t[2]-t[0],t[3]-t[1]),u=Math.floor(e/4),h=u%(o/i)*i,f=Math.floor(u/(o/i))*i,d=e%4;return C0(i,i,s,t,l,c,n,h,f,d,a)}function k0(s){let e=s.sdfCanvas;e.addEventListener("webglcontextlost",t=>{console.log("Context Lost",t),t.preventDefault(),s.contextLost=!0}),e.addEventListener("webglcontextrestored",t=>{console.log("Context Restored",t),s.contextLost=!1;let i=[];s.glyphsByFont.forEach(n=>{n.forEach(r=>{i.push(rh(r,s,!0))})}),Promise.all(i).then(()=>{sh(s),s.sdfTexture.needsUpdate=!0})})}function F0(s,e){for(let t in e)e.hasOwnProperty(t)&&(s[t]=e[t]);return s}var ks;function Fs(s){return ks||(ks=typeof document>"u"?{}:document.createElement("a")),ks.href=s,ks.href}function sh(s){if(typeof createImageBitmap!="function"){console.info("Safari<15: applying SDF canvas workaround");let{sdfCanvas:e,sdfTexture:t}=s,{width:i,height:n}=e,r=s.sdfCanvas.getContext("webgl"),a=t.image.data;(!a||a.length!==i*n*4)&&(a=new Uint8Array(i*n*4),t.image={width:i,height:n,data:a},t.flipY=!1,t.isDataTexture=!0),r.readPixels(0,0,i,n,r.RGBA,r.UNSIGNED_BYTE,a)}}var B0=qn({name:"Typesetter",dependencies:[A0,T0,Hu],init(s,e,t){return s(e,t())}}),ah=qn({name:"Typesetter",dependencies:[B0],init(s){return function(e){return new Promise((t,i)=>{s.typeset(e,t,i)})}},getTransferables(s){let e=[];for(let t in s)s[t]&&s[t].buffer&&e.push(s[t].buffer);return e}}),z0=ah.onMainThread;var $u={};function V0(s){let e=$u[s];return e||(e=$u[s]=new Xt(1,1,s,s).translate(.5,.5,0)),e}var G0="aTroikaGlyphBounds",Qu="aTroikaGlyphIndex",H0="aTroikaGlyphColor",fc=class extends hr{constructor(){super(),this.detail=1,this.curveRadius=0,this.groups=[{start:0,count:1/0,materialIndex:0},{start:0,count:1/0,materialIndex:1}],this.boundingSphere=new Hn,this.boundingBox=new Lt,this.instanceCount=0,this.setDrawRange(0,0)}computeBoundingSphere(){}computeBoundingBox(){}set detail(e){if(e!==this._detail){this._detail=e,(typeof e!="number"||e<1)&&(e=1);let t=V0(e);["position","normal","uv"].forEach(i=>{this.attributes[i]=t.attributes[i].clone()}),this.setIndex(t.getIndex().clone())}}get detail(){return this._detail}set curveRadius(e){e!==this._curveRadius&&(this._curveRadius=e,this._updateBounds())}get curveRadius(){return this._curveRadius}updateGlyphs(e,t,i,n,r){this.updateAttributeData(G0,e,4),this.updateAttributeData(Qu,t,1),this.updateAttributeData(H0,r,3),this._blockBounds=i,this._chunkedBounds=n,this.instanceCount=t.length,this.setDrawRange(0,1/0),this._updateBounds()}_updateBounds(){let e=this._blockBounds;if(e){let{curveRadius:t,boundingBox:i}=this;if(t){let{PI:n,floor:r,min:a,max:o,sin:c,cos:l}=Math,u=n/2,h=n*2,f=Math.abs(t),d=e[0]/f,p=e[2]/f,m=r((d+u)/h)!==r((p+u)/h)?-f:a(c(d)*f,c(p)*f),v=r((d-u)/h)!==r((p-u)/h)?f:o(c(d)*f,c(p)*f),y=r((d+n)/h)!==r((p+n)/h)?f*2:o(f-l(d)*f,f-l(p)*f);i.min.set(m,e[1],t<0?-y:0),i.max.set(v,e[3],t<0?0:y)}else i.min.set(e[0],e[1],0),i.max.set(e[2],e[3],0);i.getBoundingSphere(this.boundingSphere)}}applyClipRect(e){let t=this.getAttribute(Qu).count,i=this._chunkedBounds;if(i)for(let n=i.length;n--;){t=i[n].end;let r=i[n].rect;if(r[1]<e.w&&r[3]>e.y&&r[0]<e.z&&r[2]>e.x)break}this.instanceCount=t}updateAttributeData(e,t,i){let n=this.getAttribute(e);if(t)if(n&&n.array.length===t.length)n.array.set(t),n.updateRange===void 0&&(n.updateRange={offset:0,count:-1}),n.needsUpdate=!0;else{let r=new rr(t,i);r.updateRange===void 0&&(r.updateRange={offset:0,count:-1}),this.setAttribute(e,r),delete this._maxInstanceCount,this.dispose()}else n&&this.deleteAttribute(e)}},W0=`
uniform vec2 uTroikaSDFTextureSize;
uniform float uTroikaSDFGlyphSize;
uniform vec4 uTroikaTotalBounds;
uniform vec4 uTroikaClipRect;
uniform mat3 uTroikaOrient;
uniform bool uTroikaUseGlyphColors;
uniform float uTroikaEdgeOffset;
uniform float uTroikaBlurRadius;
uniform vec2 uTroikaPositionOffset;
uniform float uTroikaCurveRadius;
attribute vec4 aTroikaGlyphBounds;
attribute float aTroikaGlyphIndex;
attribute vec3 aTroikaGlyphColor;
varying vec2 vTroikaGlyphUV;
varying vec4 vTroikaTextureUVBounds;
varying float vTroikaTextureChannel;
varying vec3 vTroikaGlyphColor;
varying vec2 vTroikaGlyphDimensions;
`,X0=`
vec4 bounds = aTroikaGlyphBounds;
bounds.xz += uTroikaPositionOffset.x;
bounds.yw -= uTroikaPositionOffset.y;

vec4 outlineBounds = vec4(
  bounds.xy - uTroikaEdgeOffset - uTroikaBlurRadius,
  bounds.zw + uTroikaEdgeOffset + uTroikaBlurRadius
);
vec4 clippedBounds = vec4(
  clamp(outlineBounds.xy, uTroikaClipRect.xy, uTroikaClipRect.zw),
  clamp(outlineBounds.zw, uTroikaClipRect.xy, uTroikaClipRect.zw)
);

vec2 clippedXY = (mix(clippedBounds.xy, clippedBounds.zw, position.xy) - bounds.xy) / (bounds.zw - bounds.xy);

position.xy = mix(bounds.xy, bounds.zw, clippedXY);

uv = (position.xy - uTroikaTotalBounds.xy) / (uTroikaTotalBounds.zw - uTroikaTotalBounds.xy);

float rad = uTroikaCurveRadius;
if (rad != 0.0) {
  float angle = position.x / rad;
  position.xz = vec2(sin(angle) * rad, rad - cos(angle) * rad);
  normal.xz = vec2(sin(angle), cos(angle));
}
  
position = uTroikaOrient * position;
normal = uTroikaOrient * normal;

vTroikaGlyphUV = clippedXY.xy;
vTroikaGlyphDimensions = vec2(bounds[2] - bounds[0], bounds[3] - bounds[1]);


float txCols = uTroikaSDFTextureSize.x / uTroikaSDFGlyphSize;
vec2 txUvPerSquare = uTroikaSDFGlyphSize / uTroikaSDFTextureSize;
vec2 txStartUV = txUvPerSquare * vec2(
  mod(floor(aTroikaGlyphIndex / 4.0), txCols),
  floor(floor(aTroikaGlyphIndex / 4.0) / txCols)
);
vTroikaTextureUVBounds = vec4(txStartUV, vec2(txStartUV) + txUvPerSquare);
vTroikaTextureChannel = mod(aTroikaGlyphIndex, 4.0);
`,q0=`
uniform sampler2D uTroikaSDFTexture;
uniform vec2 uTroikaSDFTextureSize;
uniform float uTroikaSDFGlyphSize;
uniform float uTroikaSDFExponent;
uniform float uTroikaEdgeOffset;
uniform float uTroikaFillOpacity;
uniform float uTroikaBlurRadius;
uniform vec3 uTroikaStrokeColor;
uniform float uTroikaStrokeWidth;
uniform float uTroikaStrokeOpacity;
uniform bool uTroikaSDFDebug;
varying vec2 vTroikaGlyphUV;
varying vec4 vTroikaTextureUVBounds;
varying float vTroikaTextureChannel;
varying vec2 vTroikaGlyphDimensions;

float troikaSdfValueToSignedDistance(float alpha) {
  // Inverse of exponential encoding in webgl-sdf-generator
  
  float maxDimension = max(vTroikaGlyphDimensions.x, vTroikaGlyphDimensions.y);
  float absDist = (1.0 - pow(2.0 * (alpha > 0.5 ? 1.0 - alpha : alpha), 1.0 / uTroikaSDFExponent)) * maxDimension;
  float signedDist = absDist * (alpha > 0.5 ? -1.0 : 1.0);
  return signedDist;
}

float troikaGlyphUvToSdfValue(vec2 glyphUV) {
  vec2 textureUV = mix(vTroikaTextureUVBounds.xy, vTroikaTextureUVBounds.zw, glyphUV);
  vec4 rgba = texture2D(uTroikaSDFTexture, textureUV);
  float ch = floor(vTroikaTextureChannel + 0.5); //NOTE: can't use round() in WebGL1
  return ch == 0.0 ? rgba.r : ch == 1.0 ? rgba.g : ch == 2.0 ? rgba.b : rgba.a;
}

float troikaGlyphUvToDistance(vec2 uv) {
  return troikaSdfValueToSignedDistance(troikaGlyphUvToSdfValue(uv));
}

float troikaGetAADist() {
  
  #if defined(GL_OES_standard_derivatives) || __VERSION__ >= 300
  return length(fwidth(vTroikaGlyphUV * vTroikaGlyphDimensions)) * 0.5;
  #else
  return vTroikaGlyphDimensions.x / 64.0;
  #endif
}

float troikaGetFragDistValue() {
  vec2 clampedGlyphUV = clamp(vTroikaGlyphUV, 0.5 / uTroikaSDFGlyphSize, 1.0 - 0.5 / uTroikaSDFGlyphSize);
  float distance = troikaGlyphUvToDistance(clampedGlyphUV);
 
  // Extrapolate distance when outside bounds:
  distance += clampedGlyphUV == vTroikaGlyphUV ? 0.0 : 
    length((vTroikaGlyphUV - clampedGlyphUV) * vTroikaGlyphDimensions);

  

  return distance;
}

float troikaGetEdgeAlpha(float distance, float distanceOffset, float aaDist) {
  #if defined(IS_DEPTH_MATERIAL) || defined(IS_DISTANCE_MATERIAL)
  float alpha = step(-distanceOffset, -distance);
  #else

  float alpha = smoothstep(
    distanceOffset + aaDist,
    distanceOffset - aaDist,
    distance
  );
  #endif

  return alpha;
}
`,Y0=`
float aaDist = troikaGetAADist();
float fragDistance = troikaGetFragDistValue();
float edgeAlpha = uTroikaSDFDebug ?
  troikaGlyphUvToSdfValue(vTroikaGlyphUV) :
  troikaGetEdgeAlpha(fragDistance, uTroikaEdgeOffset, max(aaDist, uTroikaBlurRadius));

#if !defined(IS_DEPTH_MATERIAL) && !defined(IS_DISTANCE_MATERIAL)
vec4 fillRGBA = gl_FragColor;
fillRGBA.a *= uTroikaFillOpacity;
vec4 strokeRGBA = uTroikaStrokeWidth == 0.0 ? fillRGBA : vec4(uTroikaStrokeColor, uTroikaStrokeOpacity);
if (fillRGBA.a == 0.0) fillRGBA.rgb = strokeRGBA.rgb;
gl_FragColor = mix(fillRGBA, strokeRGBA, smoothstep(
  -uTroikaStrokeWidth - aaDist,
  -uTroikaStrokeWidth + aaDist,
  fragDistance
));
gl_FragColor.a *= edgeAlpha;
#endif

if (edgeAlpha == 0.0) {
  discard;
}
`;function j0(s){let e=Os(s,{chained:!0,extensions:{derivatives:!0},uniforms:{uTroikaSDFTexture:{value:null},uTroikaSDFTextureSize:{value:new ke},uTroikaSDFGlyphSize:{value:0},uTroikaSDFExponent:{value:0},uTroikaTotalBounds:{value:new un(0,0,0,0)},uTroikaClipRect:{value:new un(0,0,0,0)},uTroikaEdgeOffset:{value:0},uTroikaFillOpacity:{value:1},uTroikaPositionOffset:{value:new ke},uTroikaCurveRadius:{value:0},uTroikaBlurRadius:{value:0},uTroikaStrokeWidth:{value:0},uTroikaStrokeColor:{value:new Ee},uTroikaStrokeOpacity:{value:1},uTroikaOrient:{value:new ye},uTroikaUseGlyphColors:{value:!0},uTroikaSDFDebug:{value:!1}},vertexDefs:W0,vertexTransform:X0,fragmentDefs:q0,fragmentColorTransform:Y0,customRewriter({vertexShader:t,fragmentShader:i}){let n=/\buniform\s+vec3\s+diffuse\b/;return n.test(i)&&(i=i.replace(n,"varying vec3 vTroikaGlyphColor").replace(/\bdiffuse\b/g,"vTroikaGlyphColor"),n.test(t)||(t=t.replace(cc,`uniform vec3 diffuse;
$&
vTroikaGlyphColor = uTroikaUseGlyphColors ? aTroikaGlyphColor / 255.0 : diffuse;
`))),{vertexShader:t,fragmentShader:i}}});return e.transparent=!0,e.forceSinglePass=!0,Object.defineProperties(e,{isTroikaTextMaterial:{value:!0},shadowSide:{get(){return this.side},set(){}}}),e}var mc=new Wt({color:16777215,side:Ns,transparent:!0}),eh=8421504,th=new ct,Bs=new se,uc=new se,mr=[],Z0=new se,hc="+x+y";function nh(s){return Array.isArray(s)?s[0]:s}var oh=()=>{let s=new Qe(new Xt(1,1),mc);return oh=()=>s,s},ch=()=>{let s=new Qe(new Xt(1,1,32,1),mc);return ch=()=>s,s},J0={type:"syncstart"},K0={type:"synccomplete"},lh=["font","fontSize","fontStyle","fontWeight","lang","letterSpacing","lineHeight","maxWidth","overflowWrap","text","direction","textAlign","textIndent","whiteSpace","anchorX","anchorY","styleRanges","sdfGlyphSize"],$0=lh.concat("material","color","depthOffset","clipRect","curveRadius","orientation","glyphGeometryDetail"),gr=class extends Qe{constructor(){let e=new fc;super(e,null),this.text="",this.anchorX=0,this.anchorY=0,this.curveRadius=0,this.direction="auto",this.font=null,this.unicodeFontsURL=null,this.fontSize=.1,this.fontWeight="normal",this.fontStyle="normal",this.lang=null,this.letterSpacing=0,this.lineHeight="normal",this.maxWidth=1/0,this.overflowWrap="normal",this.textAlign="left",this.textIndent=0,this.whiteSpace="normal",this.material=null,this.color=null,this.styleRanges=null,this.outlineWidth=0,this.outlineColor=0,this.outlineOpacity=1,this.outlineBlur=0,this.outlineOffsetX=0,this.outlineOffsetY=0,this.strokeWidth=0,this.strokeColor=eh,this.strokeOpacity=1,this.fillOpacity=1,this.depthOffset=0,this.clipRect=null,this.orientation=hc,this.glyphGeometryDetail=1,this.sdfGlyphSize=null,this.gpuAccelerateSDF=!0,this.debugSDF=!1}sync(e){this._needsSync&&(this._needsSync=!1,this._isSyncing?(this._queuedSyncs||(this._queuedSyncs=[])).push(e):(this._isSyncing=!0,this.dispatchEvent(J0),pc({text:this.text,font:this.font,lang:this.lang,fontSize:this.fontSize||.1,fontWeight:this.fontWeight||"normal",fontStyle:this.fontStyle||"normal",letterSpacing:this.letterSpacing||0,lineHeight:this.lineHeight||"normal",maxWidth:this.maxWidth,direction:this.direction||"auto",textAlign:this.textAlign,textIndent:this.textIndent,whiteSpace:this.whiteSpace,overflowWrap:this.overflowWrap,anchorX:this.anchorX,anchorY:this.anchorY,color:this.color,styleRanges:this.styleRanges,includeCaretPositions:!0,sdfGlyphSize:this.sdfGlyphSize,gpuAccelerateSDF:this.gpuAccelerateSDF,unicodeFontsURL:this.unicodeFontsURL},(t,i)=>{this._isSyncing=!1,i||(this._textRenderInfo=t,this.geometry.updateGlyphs(t.glyphBounds,t.glyphAtlasIndices,t.blockBounds,t.chunkedBounds,t.glyphColors));let n=this._queuedSyncs;n&&(this._queuedSyncs=null,this._needsSync=!0,this.sync(r=>{n.forEach(a=>a&&a(r))})),i?this.dispatchEvent({type:"syncerror",error:i}):this.dispatchEvent(K0),e&&e(i)})))}onBeforeRender(e,t,i,n,r,a){this.sync(),r.isTroikaTextMaterial&&this._prepareForRender(r)}dispose(){this.geometry.dispose()}get textRenderInfo(){return this._textRenderInfo||null}createDerivedMaterial(e){return j0(e)}get material(){let e=this._derivedMaterial,t=this._baseMaterial||this._defaultMaterial||(this._defaultMaterial=mc.clone());if((!e||!e.isDerivedFrom(t))&&(e=this._derivedMaterial=this.createDerivedMaterial(t),t.addEventListener("dispose",function i(){t.removeEventListener("dispose",i),e.dispose()})),this.hasOutline()){let i=e._outlineMtl;return i||(i=e._outlineMtl=Object.create(e,{id:{value:e.id+.1}}),i.isTextOutlineMaterial=!0,i.depthWrite=!1,i.map=null,e.addEventListener("dispose",function n(){e.removeEventListener("dispose",n),i.dispose()})),[i,e]}else return e}set material(e){e&&e.isTroikaTextMaterial?(this._derivedMaterial=e,this._baseMaterial=e.baseMaterial):this._baseMaterial=e}hasOutline(){return!!(this.outlineWidth||this.outlineBlur||this.outlineOffsetX||this.outlineOffsetY)}get glyphGeometryDetail(){return this.geometry.detail}set glyphGeometryDetail(e){this.geometry.detail=e}get curveRadius(){return this.geometry.curveRadius}set curveRadius(e){this.geometry.curveRadius=e}get customDepthMaterial(){return nh(this.material).getDepthMaterial()}set customDepthMaterial(e){}get customDistanceMaterial(){return nh(this.material).getDistanceMaterial()}set customDistanceMaterial(e){}_prepareForRender(e){let t=e.isTextOutlineMaterial,i=e.uniforms,n=this.textRenderInfo;if(n){let{sdfTexture:o,blockBounds:c}=n;i.uTroikaSDFTexture.value=o,i.uTroikaSDFTextureSize.value.set(o.image.width,o.image.height),i.uTroikaSDFGlyphSize.value=n.sdfGlyphSize,i.uTroikaSDFExponent.value=n.sdfExponent,i.uTroikaTotalBounds.value.fromArray(c),i.uTroikaUseGlyphColors.value=!t&&!!n.glyphColors;let l=0,u=0,h=0,f,d,p,m=0,v=0;if(t){let{outlineWidth:x,outlineOffsetX:b,outlineOffsetY:w,outlineBlur:T,outlineOpacity:R}=this;l=this._parsePercent(x)||0,u=Math.max(0,this._parsePercent(T)||0),f=R,m=this._parsePercent(b)||0,v=this._parsePercent(w)||0}else h=Math.max(0,this._parsePercent(this.strokeWidth)||0),h&&(p=this.strokeColor,i.uTroikaStrokeColor.value.set(p??eh),d=this.strokeOpacity,d==null&&(d=1)),f=this.fillOpacity;i.uTroikaEdgeOffset.value=l,i.uTroikaPositionOffset.value.set(m,v),i.uTroikaBlurRadius.value=u,i.uTroikaStrokeWidth.value=h,i.uTroikaStrokeOpacity.value=d,i.uTroikaFillOpacity.value=f??1,i.uTroikaCurveRadius.value=this.curveRadius||0;let y=this.clipRect;if(y&&Array.isArray(y)&&y.length===4)i.uTroikaClipRect.value.fromArray(y);else{let x=(this.fontSize||.1)*100;i.uTroikaClipRect.value.set(c[0]-x,c[1]-x,c[2]+x,c[3]+x)}this.geometry.applyClipRect(i.uTroikaClipRect.value)}i.uTroikaSDFDebug.value=!!this.debugSDF,e.polygonOffset=!!this.depthOffset,e.polygonOffsetFactor=e.polygonOffsetUnits=this.depthOffset||0;let r=t?this.outlineColor||0:this.color;if(r==null)delete e.color;else{let o=e.hasOwnProperty("color")?e.color:e.color=new Ee;(r!==o._input||typeof r=="object")&&o.set(o._input=r)}let a=this.orientation||hc;if(a!==e._orientation){let o=i.uTroikaOrient.value;a=a.replace(/[^-+xyz]/g,"");let c=a!==hc&&a.match(/^([-+])([xyz])([-+])([xyz])$/);if(c){let[,l,u,h,f]=c;Bs.set(0,0,0)[u]=l==="-"?1:-1,uc.set(0,0,0)[f]=h==="-"?-1:1,th.lookAt(Z0,Bs.cross(uc),uc),o.setFromMatrix4(th)}else o.identity();e._orientation=a}}_parsePercent(e){if(typeof e=="string"){let t=e.match(/^(-?[\d.]+)%$/),i=t?parseFloat(t[1]):NaN;e=(isNaN(i)?0:i/100)*this.fontSize}return e}localPositionToTextCoords(e,t=new ke){t.copy(e);let i=this.curveRadius;return i&&(t.x=Math.atan2(e.x,Math.abs(i)-Math.abs(e.z))*Math.abs(i)),t}worldPositionToTextCoords(e,t=new ke){return Bs.copy(e),this.localPositionToTextCoords(this.worldToLocal(Bs),t)}raycast(e,t){let{textRenderInfo:i,curveRadius:n}=this;if(i){let r=i.blockBounds,a=n?ch():oh(),o=a.geometry,{position:c,uv:l}=o.attributes;for(let u=0;u<l.count;u++){let h=r[0]+l.getX(u)*(r[2]-r[0]),f=r[1]+l.getY(u)*(r[3]-r[1]),d=0;n&&(d=n-Math.cos(h/n)*n,h=Math.sin(h/n)*n),c.setXYZ(u,h,f,d)}o.boundingSphere=this.geometry.boundingSphere,o.boundingBox=this.geometry.boundingBox,a.matrixWorld=this.matrixWorld,a.material.side=this.material.side,mr.length=0,a.raycast(e,mr);for(let u=0;u<mr.length;u++)mr[u].object=this,t.push(mr[u])}}copy(e){let t=this.geometry;return super.copy(e),this.geometry=t,$0.forEach(i=>{this[i]=e[i]}),this}clone(){return new this.constructor().copy(this)}};lh.forEach(s=>{let e="_private_"+s;Object.defineProperty(gr.prototype,s,{get(){return this[e]},set(t){t!==this[e]&&(this[e]=t,this._needsSync=!0)}})});var XM=new Lt,qM=new Ee;var mh=Pf(hh()),Q0=new Set(["p","div","li","dd","dt","blockquote","pre","address","figcaption","tr","td","th","caption"]),e_=/^h[1-6]$/,dh=new Set(["script","style","svg","img","image","math","audio","video","object","iframe","head","nav"]),t_=new Set(["i","em","cite","var","dfn"]),n_=/x?html|xml/,fh="\u2028",i_="\xA0\xA0\xA0\xA0";function gh(s){let e=s.lastIndexOf("/");return e<0?"":s.slice(0,e+1)}function r_(s,e){let t=(gh(s)+decodeURIComponent(e.split("#")[0])).split("/"),i=[];for(let n of t)n===".."?i.pop():n!=="."&&n!==""&&i.push(n);return i.join("/")}function _c(s,e="application/xhtml+xml"){let t=new DOMParser().parseFromString(s,e);return t.getElementsByTagName("parsererror").length&&e!=="text/html"&&(t=new DOMParser().parseFromString(s,"text/html")),t}var vc=s=>(s.localName||s.nodeName||"").toLowerCase(),yc=s=>s.getAttribute?.("epub:type")||s.getAttributeNS?.("http://www.idpf.org/2007/ops","type")||"";function ph(s,e){return(s.getElementsByTagNameNS("*",e)[0]||s.getElementsByTagName("dc:"+e)[0])?.textContent.trim()||""}function s_(s){let e=[],t=null,i=(o,c={})=>{t={kind:o,text:"",italics:[],...c}},n=()=>{if(!t)return;let o=t.text,c="",l=new Int32Array(o.length+1),u=!0;for(let f=0;f<o.length;f++){l[f]=c.length;let d=o[f];d===fh?(c&&(c=c.replace(/ $/,"")+`
`),u=!0):/\s/.test(d)?(u||(c+=d==="\xA0"&&o[f+1]&&!/\s/.test(o[f+1])?"\xA0":" "),u=!0):d!=="\xAD"&&d!=="\u2060"&&d!=="\uFEFF"&&(c+=d,u=!1)}l[o.length]=c.length;let h=c.replace(/[\s]+$/,"");h.trim().length&&(t.text=h,t.italics=t.italics.map(([f,d])=>[l[f],Math.min(l[d],h.length)]).filter(([f,d])=>d>f),e.push(t)),t=null},r=(o,c)=>{for(let l=o.firstChild;l;l=l.nextSibling){if(l.nodeType===3){if(!t){if(!l.nodeValue.trim())continue;i("para",{quote:c.quote})}t.text+=l.nodeValue;continue}if(l.nodeType!==1)continue;let u=vc(l);if(dh.has(u)||u==="figcaption"||/(^|\s)caption(\s|$)/.test(l.getAttribute("class")||""))continue;let h=yc(l);if(!(/noteref|pagebreak/.test(h)||l.getAttribute("role")==="doc-noteref"||l.getAttribute("role")==="doc-pagebreak")&&!(l.getAttribute("hidden")!=null||/display:\s*none/.test(l.getAttribute("style")||"")))if(e_.test(u))n(),i("heading",{level:Number(u[1])}),r(l,{...c,italic:!1}),n();else if((u==="hgroup"||u==="header")&&l.querySelector("h1,h2,h3,h4,h5,h6")){n(),i("heading",{level:Number(l.querySelector("h1,h2,h3,h4,h5,h6").localName[1])});for(let f=l.firstElementChild;f;f=f.nextElementSibling)dh.has(vc(f))||!f.textContent.trim()||(t.text.trim()&&(t.text=t.text.trimEnd()+(_h(t.text.trim())?"\u2002":": ")),a(f,c));n()}else u==="hr"?(n(),e.push({kind:"break",text:"",italics:[]})):u==="br"?t&&(t.text+=fh):Q0.has(u)||/^(section|article|aside|header|footer|hgroup|main|body|ul|ol|dl|table|tbody|thead|figure)$/.test(u)?(n(),r(l,{...c,quote:c.quote||u==="blockquote"}),n()):a(l,c)}},a=(o,c)=>{let l=vc(o),u=t_.has(l)||/font-style:\s*italic/.test(o.getAttribute("style")||"");t||i("para",{quote:c.quote});let h=t.text.length;r(o,{...c,italic:c.italic||u}),u&&!c.italic&&t&&t.italics.push([h,t.text.length])};return r(s,{quote:!1,italic:!1}),n(),e}function _h(s){return/^[ivxlcdm]+\.?$/i.test(s)||/^\d+\.?$/.test(s)}function a_(s){let e=[],t=null,i=(n,r)=>{t={title:"",heading:"",blocks:[],fileIndex:n,bodymatter:r},e.push(t)};return s.forEach(({blocks:n,bodymatter:r},a)=>{t&&n[0]?.kind!=="heading"?t.bodymatter||=r:t=null;for(let o of n){if(o.kind==="heading"){if((!t||t.blocks.length>0||t.heading&&o.level<=3)&&i(a,r),t.heading)t.blocks.push({kind:"para",text:o.text,italics:[[0,o.text.length]],noIndent:!0});else{let l=o.text.replace(/\s+/g," ").trim();t.heading=_h(l)?`Chapter ${l.replace(/\.$/,"")}`:l}continue}t||i(a,r),t.blocks.push(o)}}),e.filter(n=>n.blocks.length||n.heading).map(n=>{let r="",a=[],o=null;for(let c of n.blocks){if(r&&(r+=`
`),c.kind==="break"){o=c;continue}o&&o.kind==="para"&&!!o.quote!=!!c.quote&&(r+=`
`);let l=o&&o.kind==="para"&&!c.quote&&!o.quote&&!c.noIndent?i_:"",u=r.length+l.length;r+=l+c.text;for(let[h,f]of c.italics)a.push([u+h,u+f]);o=c}return{title:n.heading,heading:n.heading,text:r,italics:a,bodymatter:n.bodymatter,fileIndex:n.fileIndex,words:r.split(/\s+/).length}})}function o_(s){if(!s)return-1;let e=/^epubcfi\(\/6\/(\d+)(?:\[([^\]]*)\])?/.exec(s);if(e){let i=e[2]?this.sections.findIndex(n=>n.idref===e[2]):-1;return i>=0?i:this.sections.findIndex(n=>n.spineIndex===Number(e[1])/2-1)}let t=decodeURIComponent(s.split("#")[0]);return this.sections.findIndex(i=>i.spineHref===t||t.endsWith("/"+i.spineHref))}async function xc(s){let e=s instanceof Blob?await s.arrayBuffer():s,t=await mh.default.loadAsync(e),i=async d=>{let p=t.file(d)||t.file(Object.keys(t.files).find(m=>m.toLowerCase()===d.toLowerCase())||"");if(!p)throw new Error(`Missing ${d} in the epub`);return p.async("string")};if(t.file("META-INF/encryption.xml")){let d=await i("META-INF/encryption.xml");if(/EncryptedData/.test(d)&&!/http:\/\/www\.idpf\.org\/2008\/embedding|http:\/\/ns\.adobe\.com\/pdf\/enc#RC/.test(d.replace(/<CipherReference[^>]*URI="[^"]*\.(otf|ttf|woff2?)"/g,"")))throw new Error("This epub is DRM-protected and cannot be opened")}let r=_c(await i("META-INF/container.xml"),"application/xml").getElementsByTagNameNS("*","rootfile")[0]?.getAttribute("full-path");if(!r)throw new Error("No package file in the epub");let a=_c(await i(r),"application/xml"),o=new Map;for(let d of a.getElementsByTagNameNS("*","item"))o.set(d.getAttribute("id"),{href:r_(r,d.getAttribute("href")),type:d.getAttribute("media-type")||"",props:d.getAttribute("properties")||""});let c=[...a.getElementsByTagNameNS("*","itemref")].map((d,p)=>({r:d,spineIndex:p,idref:d.getAttribute("idref"),m:o.get(d.getAttribute("idref"))})).filter(({r:d,m:p})=>d.getAttribute("linear")!=="no"&&p&&n_.test(p.type)&&!/\bnav\b/.test(p.props)).map(({spineIndex:d,idref:p,m})=>({...m,spineIndex:d,idref:p})),l=gh(r),u=[];for(let d of c){let p=_c(await i(d.href),d.type.includes("html")&&!d.type.includes("xhtml")?"text/html":"application/xhtml+xml"),m=p.getElementsByTagNameNS("*","body")[0]||p.body;if(!m)continue;let v=[yc(m),...[...m.querySelectorAll("section,article")].slice(0,3).map(yc)].join(" "),y=/bodymatter|chapter|part\b/.test(v),x=d.href.startsWith(l)?d.href.slice(l.length):d.href;u.push({href:d.href,spineHref:x,spineIndex:d.spineIndex,idref:d.idref,blocks:s_(m),bodymatter:y})}let h=a_(u);if(!h.length)throw new Error("No readable text in this epub");for(let d of h){let p=u[d.fileIndex];Object.assign(d,{spineHref:p.spineHref,spineIndex:p.spineIndex,idref:p.idref})}let f=h.findIndex(d=>d.bodymatter);return f<0&&(f=h.findIndex(d=>/^(chapter|part|book)\b/i.test(d.heading))),f<0&&(f=0),{sectionOfCfi:o_,title:ph(a,"title")||"Untitled",author:ph(a,"creator"),sections:h,start:f,chars:h.reduce((d,p)=>d+p.text.length,0)}}var bc={slug:"pride-and-prejudice",title:"Pride and Prejudice",author:"Jane Austen",library:"GSk2Y6UUmArIyfr3UZLl"},c_=[{slug:"dune",title:"Dune",author:"Frank Herbert",color:"#b44820"},{slug:"a-memory-called-empire",title:"A Memory Called Empire",author:"Arkady Martine",color:"#575249",library:"1777788356577_8uyaaa"},{slug:"the-three-body-problem",title:"The Three-Body Problem",author:"Liu Cixin",color:"#1f4e90"},{slug:"meditations",title:"Meditations",author:"Marcus Aurelius",color:"#8c5c5d",library:"JrwRCOCrgVtWUhYxZ17i"},{slug:"dune-messiah",title:"Dune Messiah",author:"Frank Herbert",color:"#072d44"},{slug:"children-of-dune",title:"Children of Dune",author:"Frank Herbert",color:"#b65d60"},{slug:"god-emperor-of-dune",title:"God Emperor of Dune",author:"Frank Herbert",color:"#1f5b41"},{slug:"heretics-of-dune",title:"Heretics of Dune",author:"Frank Herbert",color:"#16333d"},{slug:"chapterhouse-dune",title:"Chapterhouse: Dune",author:"Frank Herbert",color:"#1c2313"},{slug:"a-desolation-called-peace",title:"A Desolation Called Peace",author:"Arkady Martine",color:"#1a1414",library:"1777788406181_udemee"},{slug:"foundation",title:"Foundation",author:"Isaac Asimov",color:"#1c1410"},{slug:"hyperion",title:"Hyperion",author:"Dan Simmons",color:"#b8a89a",library:"1777788081633_eso0k4"},{slug:"the-left-hand-of-darkness",title:"The Left Hand of Darkness",author:"Ursula K. Le Guin",color:"#73c7d9"},{slug:"the-dispossessed",title:"The Dispossessed",author:"Ursula K. Le Guin",color:"#791713"},{slug:"children-of-time",title:"Children of Time",author:"Adrian Tchaikovsky",color:"#3c3f36"},{slug:"ancillary-justice",title:"Ancillary Justice",author:"Ann Leckie",color:"#3a3c3e"},{slug:"babel",title:"Babel",author:"R. F. Kuang",color:"#252628",library:"1778750668653_2k15aa"},{slug:"the-republic",title:"The Republic",author:"Plato",color:"#7a5b4f",library:"6eaZtqVlwGYjrBhFzJQr"},{slug:"thus-spoke-zarathustra",title:"Thus Spoke Zarathustra",author:"Friedrich Nietzsche",color:"#202020",library:"5WSUiI0v44x2OMdcucME"},{slug:"religion-and-nothingness",title:"Religion and Nothingness",author:"Keiji Nishitani",color:"#e2e2e3"},{slug:"escape-from-freedom",title:"Escape from Freedom",author:"Erich Fromm",color:"#4b4425"},{slug:"the-art-of-loving",title:"The Art of Loving",author:"Erich Fromm",color:"#c38834"},{slug:"manifestly-haraway",title:"Manifestly Haraway",author:"Donna Haraway",color:"#ee5e1d"},{slug:"history-of-the-peloponnesian-war",title:"History of the Peloponnesian War",author:"Thucydides",color:"#2f3135",library:"gcnKJGjbr9cgDfGyMlQ4"},{slug:"the-art-of-war",title:"The Art of War",author:"Sun Tzu",color:"#b71733",library:"B0qpKnPluJfcPPAatZYs"},{slug:"diplomacy",title:"Diplomacy",author:"Henry Kissinger",color:"#c7c5c0"},{slug:"asias-cauldron",title:"Asia\u2019s Cauldron",author:"Robert D. Kaplan",color:"#484946"},{slug:"metamorphoses",title:"Metamorphoses",author:"Ovid",color:"#877072",library:"JUrpkjlY2w7s7XI66Pl5"},{slug:"the-tale-of-kieu",title:"The Tale of Kieu",author:"Nguyen Du",color:"#8b8d77"},{slug:"the-sorrow-of-war",title:"The Sorrow of War",author:"Bao Ninh",color:"#514428"},{slug:"musashi",title:"Musashi",author:"Eiji Yoshikawa",color:"#e8e6e0"},{slug:"pachinko",title:"Pachinko",author:"Min Jin Lee",color:"#cbd0b7"}],vh=s=>c_.find(e=>e.slug===s)||null;function Gs(s,e){let t={"signed-out":["Your books are kept in your library and open once you sign in.","Sign in from the Reading test panel (before entering VR)."],"no-book":["This book isn\u2019t in the cabin yet."],error:[`The book couldn\u2019t be opened: ${s.error||"unknown error"}.`]}[e],i=[s.author,"",...t].join(`
`);return{title:s.title,author:s.author,key:`placeholder|${e}|${s.slug}`,start:0,chars:i.length,placeholder:e,sections:[{title:s.title,heading:s.title,text:i,italics:[[0,s.author.length]],bodymatter:!0,words:30}]}}var yh=()=>{};var bh=function(s){let e=[],t=0;for(let i=0;i<s.length;i++){let n=s.charCodeAt(i);n<128?e[t++]=n:n<2048?(e[t++]=n>>6|192,e[t++]=n&63|128):(n&64512)===55296&&i+1<s.length&&(s.charCodeAt(i+1)&64512)===56320?(n=65536+((n&1023)<<10)+(s.charCodeAt(++i)&1023),e[t++]=n>>18|240,e[t++]=n>>12&63|128,e[t++]=n>>6&63|128,e[t++]=n&63|128):(e[t++]=n>>12|224,e[t++]=n>>6&63|128,e[t++]=n&63|128)}return e},l_=function(s){let e=[],t=0,i=0;for(;t<s.length;){let n=s[t++];if(n<128)e[i++]=String.fromCharCode(n);else if(n>191&&n<224){let r=s[t++];e[i++]=String.fromCharCode((n&31)<<6|r&63)}else if(n>239&&n<365){let r=s[t++],a=s[t++],o=s[t++],c=((n&7)<<18|(r&63)<<12|(a&63)<<6|o&63)-65536;e[i++]=String.fromCharCode(55296+(c>>10)),e[i++]=String.fromCharCode(56320+(c&1023))}else{let r=s[t++],a=s[t++];e[i++]=String.fromCharCode((n&15)<<12|(r&63)<<6|a&63)}}return e.join("")},Sh={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(s,e){if(!Array.isArray(s))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let n=0;n<s.length;n+=3){let r=s[n],a=n+1<s.length,o=a?s[n+1]:0,c=n+2<s.length,l=c?s[n+2]:0,u=r>>2,h=(r&3)<<4|o>>4,f=(o&15)<<2|l>>6,d=l&63;c||(d=64,a||(f=64)),i.push(t[u],t[h],t[f],t[d])}return i.join("")},encodeString(s,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(s):this.encodeByteArray(bh(s),e)},decodeString(s,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(s):l_(this.decodeStringToByteArray(s,e))},decodeStringToByteArray(s,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let n=0;n<s.length;){let r=t[s.charAt(n++)],o=n<s.length?t[s.charAt(n)]:0;++n;let l=n<s.length?t[s.charAt(n)]:64;++n;let h=n<s.length?t[s.charAt(n)]:64;if(++n,r==null||o==null||l==null||h==null)throw new wc;let f=r<<2|o>>4;if(i.push(f),l!==64){let d=o<<4&240|l>>2;if(i.push(d),h!==64){let p=l<<6&192|h;i.push(p)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let s=0;s<this.ENCODED_VALS.length;s++)this.byteToCharMap_[s]=this.ENCODED_VALS.charAt(s),this.charToByteMap_[this.byteToCharMap_[s]]=s,this.byteToCharMapWebSafe_[s]=this.ENCODED_VALS_WEBSAFE.charAt(s),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[s]]=s,s>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(s)]=s,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(s)]=s)}}},wc=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},u_=function(s){let e=bh(s);return Sh.encodeByteArray(e,!0)},Mc=function(s){return u_(s).replace(/\./g,"")},Hs=function(s){try{return Sh.decodeString(s,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function h_(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var d_=()=>h_().__FIREBASE_DEFAULTS__,f_=()=>{if(typeof process>"u"||typeof process.env>"u")return;let s=process.env.__FIREBASE_DEFAULTS__;if(s)return JSON.parse(s)},p_=()=>{if(typeof document>"u")return;let s;try{s=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=s&&Hs(s[1]);return e&&JSON.parse(e)},Tc=()=>{try{return yh()||d_()||f_()||p_()}catch(s){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${s}`);return}},wh=s=>Tc()?.emulatorHosts?.[s];var Ac=()=>Tc()?.config,Cc=s=>Tc()?.[`_${s}`];var Ii=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,i)=>{t?this.reject(t):this.resolve(i),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,i))}}};function ut(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Eh(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ut())}function Mh(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Th(){let s=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof s=="object"&&s.id!==void 0}function Ah(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Ch(){let s=ut();return s.indexOf("MSIE ")>=0||s.indexOf("Trident/")>=0}function Ih(){try{return typeof indexedDB=="object"}catch{return!1}}function Rh(){return new Promise((s,e)=>{try{let t=!0,i="validate-browser-context-for-indexeddb-analytics-module",n=self.indexedDB.open(i);n.onsuccess=()=>{n.result.close(),t||self.indexedDB.deleteDatabase(i),s(!0)},n.onupgradeneeded=()=>{t=!1},n.onerror=()=>{e(n.error?.message||"")}}catch(t){e(t)}})}var m_="FirebaseError",Ut=class s extends Error{constructor(e,t,i){super(t),this.code=e,this.customData=i,this.name=m_,Object.setPrototypeOf(this,s.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,dn.prototype.create)}},dn=class{constructor(e,t,i){this.service=e,this.serviceName=t,this.errors=i}create(e,...t){let i=t[0]||{},n=`${this.service}/${e}`,r=this.errors[e],a=r?g_(r,i):"Error",o=`${this.serviceName}: ${a} (${n}).`;return new Ut(n,o,i)}};function g_(s,e){try{let t=0,i="";for(;t<s.length;){let n=s.indexOf("{$",t);if(n===-1){i+=s.substring(t);break}let r=s.indexOf("}",n+2);if(r===-1){i+=s.substring(t);break}let a=s.substring(n+2,r),o=e[a];i+=s.substring(t,n)+(o!=null?String(o):`<${a}?>`),t=r+1}return i}catch{return s}}function Ph(s){for(let e in s)if(Object.prototype.hasOwnProperty.call(s,e))return!1;return!0}function Nn(s,e){if(s===e)return!0;let t=Object.keys(s),i=Object.keys(e);for(let n of t){if(!i.includes(n))return!1;let r=s[n],a=e[n];if(xh(r)&&xh(a)){if(!Nn(r,a))return!1}else if(r!==a)return!1}for(let n of i)if(!t.includes(n))return!1;return!0}function xh(s){return s!==null&&typeof s=="object"}function Ri(s){let e=[];for(let[t,i]of Object.entries(s))Array.isArray(i)?i.forEach(n=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(n))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(i));return e.length?"&"+e.join("&"):""}function Pi(s){let e={};return s.replace(/^\?/,"").split("&").forEach(i=>{if(i){let[n,r]=i.split("=");e[decodeURIComponent(n)]=decodeURIComponent(r)}}),e}function Di(s){let e=s.indexOf("?");if(!e)return"";let t=s.indexOf("#",e);return s.substring(e,t>0?t:void 0)}function Dh(s,e){let t=new Ec(s,e);return t.subscribe.bind(t)}var Ec=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(i=>{this.error(i)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,i){let n;if(e===void 0&&t===void 0&&i===void 0)throw new Error("Missing Observer.");__(e,["next","error","complete"])?n=e:n={next:e,error:t,complete:i},n.next===void 0&&(n.next=Sc),n.error===void 0&&(n.error=Sc),n.complete===void 0&&(n.complete=Sc);let r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?n.error(this.finalError):n.complete()}catch{}}),this.observers.push(n),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(i){typeof console<"u"&&console.error&&console.error(i)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function __(s,e){if(typeof s!="object"||s===null)return!1;for(let t of e)if(t in s&&typeof s[t]=="function")return!0;return!1}function Sc(){}var QM=14400*1e3;function fn(s){return s&&s._delegate?s._delegate:s}function Ws(s){try{return(s.startsWith("http://")||s.startsWith("https://")?new URL(s).hostname:s).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Lh(s){return(await fetch(s,{credentials:"include"})).ok}var Yt=class{constructor(e,t,i){this.name=e,this.instanceFactory=t,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Jn="[DEFAULT]";var Ic=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let i=new Ii;if(this.instancesDeferred.set(t,i),this.isInitialized(t)||this.shouldAutoInitialize())try{let n=this.getOrInitializeService({instanceIdentifier:t});n&&i.resolve(n)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),i=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(n){if(i)return null;throw n}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(y_(e))try{this.getOrInitializeService({instanceIdentifier:Jn})}catch{}for(let[t,i]of this.instancesDeferred.entries()){let n=this.normalizeInstanceIdentifier(t);try{let r=this.getOrInitializeService({instanceIdentifier:n});i.resolve(r)}catch{}}}}clearInstance(e=Jn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Jn){return this.instances.has(e)}getOptions(e=Jn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,i=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let n=this.getOrInitializeService({instanceIdentifier:i,options:t});for(let[r,a]of this.instancesDeferred.entries()){let o=this.normalizeInstanceIdentifier(r);i===o&&a.resolve(n)}return n}onInit(e,t){let i=this.normalizeInstanceIdentifier(t),n=this.onInitCallbacks.get(i)??new Set;n.add(e),this.onInitCallbacks.set(i,n);let r=this.instances.get(i);return r&&e(r,i),()=>{n.delete(e)}}invokeOnInitCallbacks(e,t){let i=this.onInitCallbacks.get(t);if(i)for(let n of i)try{n(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let i=this.instances.get(e);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:v_(e),options:t}),this.instances.set(e,i),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(i,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,i)}catch{}return i||null}normalizeInstanceIdentifier(e=Jn){return this.component?this.component.multipleInstances?e:Jn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function v_(s){return s===Jn?void 0:s}function y_(s){return s.instantiationMode==="EAGER"}var Xs=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Ic(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var x_=[],Oe;(function(s){s[s.DEBUG=0]="DEBUG",s[s.VERBOSE=1]="VERBOSE",s[s.INFO=2]="INFO",s[s.WARN=3]="WARN",s[s.ERROR=4]="ERROR",s[s.SILENT=5]="SILENT"})(Oe||(Oe={}));var b_={debug:Oe.DEBUG,verbose:Oe.VERBOSE,info:Oe.INFO,warn:Oe.WARN,error:Oe.ERROR,silent:Oe.SILENT},S_=Oe.INFO,w_={[Oe.DEBUG]:"log",[Oe.VERBOSE]:"log",[Oe.INFO]:"info",[Oe.WARN]:"warn",[Oe.ERROR]:"error"},E_=(s,e,...t)=>{if(e<s.logLevel)return;let i=new Date().toISOString(),n=w_[e];if(n)console[n](`[${i}]  ${s.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Li=class{constructor(e){this.name=e,this._logLevel=S_,this._logHandler=E_,this._userLogHandler=null,x_.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Oe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?b_[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Oe.DEBUG,...e),this._logHandler(this,Oe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Oe.VERBOSE,...e),this._logHandler(this,Oe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Oe.INFO,...e),this._logHandler(this,Oe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Oe.WARN,...e),this._logHandler(this,Oe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Oe.ERROR,...e),this._logHandler(this,Oe.ERROR,...e)}};var M_=(s,e)=>e.some(t=>s instanceof t),Nh,Uh;function T_(){return Nh||(Nh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function A_(){return Uh||(Uh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Oh=new WeakMap,Pc=new WeakMap,kh=new WeakMap,Rc=new WeakMap,Lc=new WeakMap;function C_(s){let e=new Promise((t,i)=>{let n=()=>{s.removeEventListener("success",r),s.removeEventListener("error",a)},r=()=>{t(jt(s.result)),n()},a=()=>{i(s.error),n()};s.addEventListener("success",r),s.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Oh.set(t,s)}).catch(()=>{}),Lc.set(e,s),e}function I_(s){if(Pc.has(s))return;let e=new Promise((t,i)=>{let n=()=>{s.removeEventListener("complete",r),s.removeEventListener("error",a),s.removeEventListener("abort",a)},r=()=>{t(),n()},a=()=>{i(s.error||new DOMException("AbortError","AbortError")),n()};s.addEventListener("complete",r),s.addEventListener("error",a),s.addEventListener("abort",a)});Pc.set(s,e)}var Dc={get(s,e,t){if(s instanceof IDBTransaction){if(e==="done")return Pc.get(s);if(e==="objectStoreNames")return s.objectStoreNames||kh.get(s);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return jt(s[e])},set(s,e,t){return s[e]=t,!0},has(s,e){return s instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in s}};function Fh(s){Dc=s(Dc)}function R_(s){return s===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let i=s.call(qs(this),e,...t);return kh.set(i,e.sort?e.sort():[e]),jt(i)}:A_().includes(s)?function(...e){return s.apply(qs(this),e),jt(Oh.get(this))}:function(...e){return jt(s.apply(qs(this),e))}}function P_(s){return typeof s=="function"?R_(s):(s instanceof IDBTransaction&&I_(s),M_(s,T_())?new Proxy(s,Dc):s)}function jt(s){if(s instanceof IDBRequest)return C_(s);if(Rc.has(s))return Rc.get(s);let e=P_(s);return e!==s&&(Rc.set(s,e),Lc.set(e,s)),e}var qs=s=>Lc.get(s);function zh(s,e,{blocked:t,upgrade:i,blocking:n,terminated:r}={}){let a=indexedDB.open(s,e),o=jt(a);return i&&a.addEventListener("upgradeneeded",c=>{i(jt(a.result),c.oldVersion,c.newVersion,jt(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),o.then(c=>{r&&c.addEventListener("close",()=>r()),n&&c.addEventListener("versionchange",l=>n(l.oldVersion,l.newVersion,l))}).catch(()=>{}),o}var D_=["get","getKey","getAll","getAllKeys","count"],L_=["put","add","delete","clear"],Nc=new Map;function Bh(s,e){if(!(s instanceof IDBDatabase&&!(e in s)&&typeof e=="string"))return;if(Nc.get(e))return Nc.get(e);let t=e.replace(/FromIndex$/,""),i=e!==t,n=L_.includes(t);if(!(t in(i?IDBIndex:IDBObjectStore).prototype)||!(n||D_.includes(t)))return;let r=async function(a,...o){let c=this.transaction(a,n?"readwrite":"readonly"),l=c.store;return i&&(l=l.index(o.shift())),(await Promise.all([l[t](...o),n&&c.done]))[0]};return Nc.set(e,r),r}Fh(s=>({...s,get:(e,t,i)=>Bh(e,t)||s.get(e,t,i),has:(e,t)=>!!Bh(e,t)||s.has(e,t)}));var Oc=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(N_(t)){let i=t.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(t=>t).join(" ")}};function N_(s){return s.getComponent()?.type==="VERSION"}var kc="@firebase/app",Vh="0.16.2";var mn=new Li("@firebase/app"),U_="@firebase/app-compat",O_="@firebase/analytics-compat",k_="@firebase/analytics",F_="@firebase/app-check-compat",B_="@firebase/app-check",z_="@firebase/auth",V_="@firebase/auth-compat",G_="@firebase/database",H_="@firebase/data-connect",W_="@firebase/database-compat",X_="@firebase/functions",q_="@firebase/functions-compat",Y_="@firebase/installations",j_="@firebase/installations-compat",Z_="@firebase/messaging",J_="@firebase/messaging-compat",K_="@firebase/performance",$_="@firebase/performance-compat",Q_="@firebase/remote-config",ev="@firebase/remote-config-compat",tv="@firebase/storage",nv="@firebase/storage-compat",iv="@firebase/firestore",rv="@firebase/ai",sv="@firebase/firestore-compat",av="firebase",ov="12.19.0";var Fc="[DEFAULT]",cv={[kc]:"fire-core",[U_]:"fire-core-compat",[k_]:"fire-analytics",[O_]:"fire-analytics-compat",[B_]:"fire-app-check",[F_]:"fire-app-check-compat",[z_]:"fire-auth",[V_]:"fire-auth-compat",[G_]:"fire-rtdb",[H_]:"fire-data-connect",[W_]:"fire-rtdb-compat",[X_]:"fire-fn",[q_]:"fire-fn-compat",[Y_]:"fire-iid",[j_]:"fire-iid-compat",[Z_]:"fire-fcm",[J_]:"fire-fcm-compat",[K_]:"fire-perf",[$_]:"fire-perf-compat",[Q_]:"fire-rc",[ev]:"fire-rc-compat",[tv]:"fire-gcs",[nv]:"fire-gcs-compat",[iv]:"fire-fst",[sv]:"fire-fst-compat",[rv]:"fire-vertex","fire-js":"fire-js",[av]:"fire-js-all"};var Ys=new Map,lv=new Map,Bc=new Map;function Gh(s,e){try{s.container.addComponent(e)}catch(t){mn.debug(`Component ${e.name} failed to register with FirebaseApp ${s.name}`,t)}}function Ni(s){let e=s.name;if(Bc.has(e))return mn.debug(`There were multiple attempts to register component ${e}.`),!1;Bc.set(e,s);for(let t of Ys.values())Gh(t,s);for(let t of lv.values())Gh(t,s);return!0}function Hc(s,e){let t=s.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),s.container.getProvider(e)}function Ot(s){return s==null?!1:s.settings!==void 0}var uv={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},pn=new dn("app","Firebase",uv);var zc=class{constructor(e,t,i){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new Yt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw pn.create("app-deleted",{appName:this._name})}};var Ui=ov;function Wc(s,e={}){let t=s;typeof e!="object"&&(e={name:e});let i={name:Fc,automaticDataCollectionEnabled:!0,...e},n=i.name;if(typeof n!="string"||!n)throw pn.create("bad-app-name",{appName:String(n)});if(t||(t=Ac()),!t)throw pn.create("no-options");let r=Ys.get(n);if(r)if(Nn(t,r.options)){if(Nn(i,r.config))return r;throw pn.create("duplicate-app",{appName:n,mismatchedParam:"config",oldValue:JSON.stringify(r.config),newValue:JSON.stringify(i)})}else throw pn.create("duplicate-app",{appName:n,mismatchedParam:"options",oldValue:JSON.stringify(r.options),newValue:JSON.stringify(t)});let a=new Xs(n);for(let c of Bc.values())a.addComponent(c);let o=new zc(t,i,a);return Ys.set(n,o),o}function qh(s=Fc){let e=Ys.get(s);if(!e&&s===Fc&&Ac())return Wc();if(!e)throw pn.create("no-app",{appName:s});return e}function Un(s,e,t){let i=cv[s]??s;t&&(i+=`-${t}`);let n=i.match(/\s|\//),r=e.match(/\s|\//);if(n||r){let a=[`Unable to register library "${i}" with version "${e}":`];n&&a.push(`library name "${i}" contains illegal characters (whitespace or "/")`),n&&r&&a.push("and"),r&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),mn.warn(a.join(" "));return}Ni(new Yt(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var hv="firebase-heartbeat-database",dv=1,_r="firebase-heartbeat-store",Uc=null;function Yh(){return Uc||(Uc=zh(hv,dv,{upgrade:(s,e)=>{switch(e){case 0:try{s.createObjectStore(_r)}catch(t){console.warn(t)}}}}).catch(s=>{throw pn.create("idb-open",{originalErrorMessage:s.message})})),Uc}async function fv(s){try{let t=(await Yh()).transaction(_r),i=await t.objectStore(_r).get(jh(s));return await t.done,i}catch(e){if(e instanceof Ut)mn.warn(e.message);else{let t=pn.create("idb-get",{originalErrorMessage:e?.message});mn.warn(t.message)}}}async function Hh(s,e){try{let i=(await Yh()).transaction(_r,"readwrite");await i.objectStore(_r).put(e,jh(s)),await i.done}catch(t){if(t instanceof Ut)mn.warn(t.message);else{let i=pn.create("idb-set",{originalErrorMessage:t?.message});mn.warn(i.message)}}}function jh(s){return`${s.name}!${s.options.appId}`}var pv=1024,mv=30,Vc=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Gc(t),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Wh();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(n=>n.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:t}),this._heartbeatsCache.heartbeats.length>mv){let n=_v(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(n,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){mn.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=Wh(),{heartbeatsToSend:t,unsentEntries:i}=gv(this._heartbeatsCache.heartbeats),n=Mc(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),n}catch(e){return mn.warn(e),""}}};function Wh(){return new Date().toISOString().substring(0,10)}function gv(s,e=pv){let t=[],i=s.slice();for(let n of s){let r=t.find(a=>a.agent===n.agent);if(r){if(r.dates.push(n.date),Xh(t)>e){r.dates.pop();break}}else if(t.push({agent:n.agent,dates:[n.date]}),Xh(t)>e){t.pop();break}i=i.slice(1)}return{heartbeatsToSend:t,unsentEntries:i}}var Gc=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ih()?Rh().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await fv(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let i=await this.read();return Hh(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let i=await this.read();return Hh(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function Xh(s){return Mc(JSON.stringify({version:2,heartbeats:s})).length}function _v(s){if(s.length===0)return-1;let e=0,t=s[0].date;for(let i=1;i<s.length;i++)s[i].date<t&&(t=s[i].date,e=i);return e}function vv(s){Ni(new Yt("platform-logger",e=>new Oc(e),"PRIVATE")),Ni(new Yt("heartbeat",e=>new Vc(e),"PRIVATE")),Un(kc,Vh,s),Un(kc,Vh,"esm2020"),Un("fire-js","")}vv("");var yv="firebase",xv="12.19.0";Un(yv,xv,"app");function pd(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var md=pd,gd=new dn("auth","Firebase",pd());var ta=new Li("@firebase/auth");function Zs(s,...e){ta.logLevel<=Oe.WARN&&ta.warn(`Auth (${Ui}): ${s}`,...e)}function Js(s,...e){ta.logLevel<=Oe.ERROR&&ta.error(`Auth (${Ui}): ${s}`,...e)}function Tt(s,...e){throw fl(s,...e)}function kt(s,...e){return fl(s,...e)}function Ea(s,e,t){let i={...md(),[e]:t};return new dn("auth","Firebase",i).create(e,{appName:s.name})}function Kn(s){return Ea(s,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function bv(s,e,t){let i=t;if(!(e instanceof i))throw i.name!==e.constructor.name&&Tt(s,"argument-error"),Ea(s,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function fl(s,...e){if(typeof s!="string"){let t=e[0],i=[...e.slice(1)];return i[0]&&(i[0].appName=s.name),s._errorFactory.create(t,...i)}return gd.create(s,...e)}function me(s,e,...t){if(!s)throw fl(e,...t)}function Zt(s){let e="INTERNAL ASSERTION FAILED: "+s;throw Js(e),new Error(e)}function _n(s,e){s||Zt(e)}function Jc(){return typeof self<"u"&&self.location?.href||""}function Sv(){return Zh()==="http:"||Zh()==="https:"}function Zh(){return typeof self<"u"&&self.location?.protocol||null}function wv(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Sv()||Th()||"connection"in navigator)?navigator.onLine:!0}function Ev(){if(typeof navigator>"u")return null;let s=navigator;return s.languages&&s.languages[0]||s.language||null}var $n=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,_n(t>e,"Short delay should be less than long delay!"),this.isMobile=Eh()||Ah()}get(){return wv()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function pl(s,e){_n(s.emulator,"Emulator should always be set here");let{url:t}=s.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var na=class{static initialize(e,t,i){this.fetchImpl=e,t&&(this.headersImpl=t),i&&(this.responseImpl=i)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Zt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Zt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Zt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var Mv={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var Tv=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Av=new $n(3e4,6e4);function it(s,e){return s.tenantId&&!e.tenantId?{...e,tenantId:s.tenantId}:e}async function ht(s,e,t,i,n={}){return _d(s,n,async()=>{let r={},a={};i&&(e==="GET"?a=i:r={body:JSON.stringify(i)});let o=Ri({...a,key:s.config.apiKey}).slice(1),c=await s._getAdditionalHeaders();c["Content-Type"]="application/json",s.languageCode&&(c["X-Firebase-Locale"]=s.languageCode);let l={method:e,headers:c,...r};return Mh()||(l.referrerPolicy="strict-origin-when-cross-origin"),s.emulatorConfig&&Ws(s.emulatorConfig.host)&&(l.credentials="include"),na.fetch()(await vd(s,s.config.apiHost,t,o),l)})}async function _d(s,e,t){s._canInitEmulator=!1;let i={...Mv,...e};try{let n=new Kc(s),r=await Promise.race([t(),n.promise]);n.clearNetworkTimeout();let a=await r.json();if("needConfirmation"in a)throw yr(s,"account-exists-with-different-credential",a);if(r.ok&&!("errorMessage"in a))return a;{let o=r.ok?a.errorMessage:a.error.message,[c,l]=o.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw yr(s,"credential-already-in-use",a);if(c==="EMAIL_EXISTS")throw yr(s,"email-already-in-use",a);if(c==="USER_DISABLED")throw yr(s,"user-disabled",a);let u=i[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(l)throw Ea(s,u,l);Tt(s,u)}}catch(n){if(n instanceof Ut)throw n;Tt(s,"network-request-failed",{message:String(n)})}}async function ri(s,e,t,i,n={}){let r=await ht(s,e,t,i,n);return"mfaPendingCredential"in r&&Tt(s,"multi-factor-auth-required",{_serverResponse:r}),r}async function vd(s,e,t,i){let n=`${e}${t}?${i}`,r=s,a=r.config.emulator?pl(s.config,n):`${s.config.apiScheme}://${n}`;return Tv.includes(t)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(a).toString():a}function Cv(s){switch(s){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Kc=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,i)=>{this.timer=setTimeout(()=>i(kt(this.auth,"network-request-failed")),Av.get())})}};function yr(s,e,t){let i={appName:s.name};t.email&&(i.email=t.email),t.phoneNumber&&(i.phoneNumber=t.phoneNumber);let n=kt(s,e,i);return n.customData._tokenResponse=t,n}function Jh(s){return s!==void 0&&s.enterprise!==void 0}var ia=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Cv(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function yd(s,e){return ht(s,"GET","/v2/recaptchaConfig",it(s,e))}async function Iv(s,e){return ht(s,"POST","/v1/accounts:delete",e)}async function ra(s,e){return ht(s,"POST","/v1/accounts:lookup",e)}function xr(s){if(s)try{let e=new Date(Number(s));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function xd(s,e=!1){let t=fn(s),i=await t.getIdToken(e),n=ml(i);me(n&&n.exp&&n.auth_time&&n.iat,t.auth,"internal-error");let r=typeof n.firebase=="object"?n.firebase:void 0,a=r?.sign_in_provider;return{claims:n,token:i,authTime:xr(Xc(n.auth_time)),issuedAtTime:xr(Xc(n.iat)),expirationTime:xr(Xc(n.exp)),signInProvider:a||null,signInSecondFactor:r?.sign_in_second_factor||null}}function Xc(s){return Number(s)*1e3}function ml(s){let[e,t,i]=s.split(".");if(e===void 0||t===void 0||i===void 0)return Js("JWT malformed, contained fewer than 3 sections"),null;try{let n=Hs(t);return n?JSON.parse(n):(Js("Failed to decode base64 JWT payload"),null)}catch(n){return Js("Caught error parsing JWT payload as JSON",n?.toString()),null}}function Kh(s){let e=ml(s);return me(e,"internal-error"),me(typeof e.exp<"u","internal-error"),me(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function Mr(s,e,t=!1){if(t)return e;try{return await e}catch(i){throw i instanceof Ut&&Rv(i)&&s.auth.currentUser===s&&await s.auth.signOut(),i}}function Rv({code:s}){return s==="auth/user-disabled"||s==="auth/user-token-expired"}var $c=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let i=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var Tr=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=xr(this.lastLoginAt),this.creationTime=xr(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function sa(s){let e=s.auth,t=await s.getIdToken(),i=await Mr(s,ra(e,{idToken:t}));me(i?.users.length,e,"internal-error");let n=i.users[0];s._notifyReloadListener(n);let r=n.providerUserInfo?.length?Sd(n.providerUserInfo):[],a=Pv(s.providerData,r),o=s.isAnonymous,c=!(s.email&&n.passwordHash)&&!a?.length,l=o?c:!1,u={uid:n.localId,displayName:n.displayName||null,photoURL:n.photoUrl||null,email:n.email||null,emailVerified:n.emailVerified||!1,phoneNumber:n.phoneNumber||null,tenantId:n.tenantId||null,providerData:a,metadata:new Tr(n.createdAt,n.lastLoginAt),isAnonymous:l};Object.assign(s,u)}async function bd(s){let e=fn(s);await sa(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Pv(s,e){return[...s.filter(i=>!e.some(n=>n.providerId===i.providerId)),...e]}function Sd(s){return s.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}async function Dv(s,e){let t=await _d(s,{},async()=>{let i=Ri({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:n,apiKey:r}=s.config,a=await vd(s,n,"/v1/token",`key=${r}`),o=await s._getAdditionalHeaders();o["Content-Type"]="application/x-www-form-urlencoded";let c={method:"POST",headers:o,body:i};return s.emulatorConfig&&Ws(s.emulatorConfig.host)&&(c.credentials="include"),na.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Lv(s,e){return ht(s,"POST","/v2/accounts:revokeToken",it(s,e))}var br=class s{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){me(e.idToken,"internal-error"),me(typeof e.idToken<"u","internal-error"),me(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Kh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){me(e.length!==0,"internal-error");let t=Kh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(me(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:i,refreshToken:n,expiresIn:r}=await Dv(e,t);this.updateTokensAndExpiration(i,n,Number(r))}updateTokensAndExpiration(e,t,i){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+i*1e3}static fromJSON(e,t){let{refreshToken:i,accessToken:n,expirationTime:r}=t,a=new s;return i&&(me(typeof i=="string","internal-error",{appName:e}),a.refreshToken=i),n&&(me(typeof n=="string","internal-error",{appName:e}),a.accessToken=n),r&&(me(typeof r=="number","internal-error",{appName:e}),a.expirationTime=r),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new s,this.toJSON())}_performRefresh(){return Zt("not implemented")}};function On(s,e){me(typeof s=="string"||typeof s>"u","internal-error",{appName:e})}var kn=class s{constructor({uid:e,auth:t,stsTokenManager:i,...n}){this.providerId="firebase",this.proactiveRefresh=new $c(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=n.displayName||null,this.email=n.email||null,this.emailVerified=n.emailVerified||!1,this.phoneNumber=n.phoneNumber||null,this.photoURL=n.photoURL||null,this.isAnonymous=n.isAnonymous||!1,this.tenantId=n.tenantId||null,this.providerData=n.providerData?[...n.providerData]:[],this.metadata=new Tr(n.createdAt||void 0,n.lastLoginAt||void 0)}async getIdToken(e){let t=await Mr(this,this.stsTokenManager.getToken(this.auth,e));return me(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return xd(this,e)}reload(){return bd(this)}_assign(e){this!==e&&(me(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new s({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){me(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let i=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),i=!0),t&&await sa(this),await this.auth._persistUserIfCurrent(this),i&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ot(this.auth.app))return Promise.reject(Kn(this.auth));let e=await this.getIdToken();return await Mr(this,Iv(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let i=t.displayName??void 0,n=t.email??void 0,r=t.phoneNumber??void 0,a=t.photoURL??void 0,o=t.tenantId??void 0,c=t._redirectEventId??void 0,l=t.createdAt??void 0,u=t.lastLoginAt??void 0,{uid:h,emailVerified:f,isAnonymous:d,providerData:p,stsTokenManager:m}=t;me(h&&m,e,"internal-error");let v=br.fromJSON(this.name,m);me(typeof h=="string",e,"internal-error"),On(i,e.name),On(n,e.name),me(typeof f=="boolean",e,"internal-error"),me(typeof d=="boolean",e,"internal-error"),On(r,e.name),On(a,e.name),On(o,e.name),On(c,e.name),On(l,e.name),On(u,e.name);let y=new s({uid:h,auth:e,email:n,emailVerified:f,displayName:i,isAnonymous:d,photoURL:a,phoneNumber:r,tenantId:o,stsTokenManager:v,createdAt:l,lastLoginAt:u});return p&&Array.isArray(p)&&(y.providerData=p.map(x=>({...x}))),c&&(y._redirectEventId=c),y}static async _fromIdTokenResponse(e,t,i=!1){let n=new br;n.updateFromServerResponse(t);let r=new s({uid:t.localId,auth:e,stsTokenManager:n,isAnonymous:i});return await sa(r),r}static async _fromGetAccountInfoResponse(e,t,i){let n=t.users[0];me(n.localId!==void 0,"internal-error");let r=n.providerUserInfo!==void 0?Sd(n.providerUserInfo):[],a=!(n.email&&n.passwordHash)&&!r?.length,o=new br;o.updateFromIdToken(i);let c=new s({uid:n.localId,auth:e,stsTokenManager:o,isAnonymous:a}),l={uid:n.localId,displayName:n.displayName||null,photoURL:n.photoUrl||null,email:n.email||null,emailVerified:n.emailVerified||!1,phoneNumber:n.phoneNumber||null,tenantId:n.tenantId||null,providerData:r,metadata:new Tr(n.createdAt,n.lastLoginAt),isAnonymous:!(n.email&&n.passwordHash)&&!r?.length};return Object.assign(c,l),c}};var $h=new Map;function gn(s){_n(s instanceof Function,"Expected a class definition");let e=$h.get(s);return e?(_n(e instanceof s,"Instance stored in cache mismatched with class"),e):(e=new s,$h.set(s,e),e)}var aa=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};aa.type="NONE";var Qc=aa;function Ks(s,e,t){return`firebase:${s}:${e}:${t}`}var Sr=class s{constructor(e,t,i){this.persistence=e,this.auth=t,this.userKey=i;let{config:n,name:r}=this.auth;this.fullUserKey=Ks(this.userKey,n.apiKey,r),this.fullPersistenceKey=Ks("persistence",n.apiKey,r),this.boundEventHandler=t._onStorageEvent.bind(t);try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await ra(this.auth,{idToken:e}).catch(()=>{});return t?kn._fromGetAccountInfoResponse(this.auth,t,e):null}return kn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,i="authUser"){if(!t.length)return new s(gn(Qc),e,i);let n=(await Promise.all(t.map(async l=>{try{if(await l._isAvailable())return l}catch{return}}))).filter(l=>l),r=n[0]||gn(Qc),a=Ks(i,e.config.apiKey,e.name),o=null;for(let l of t)try{let u=await l._get(a);if(u){let h;if(typeof u=="string"){let f=await ra(e,{idToken:u}).catch(()=>{});if(!f)break;h=await kn._fromGetAccountInfoResponse(e,f,u)}else h=kn._fromJSON(e,u);l!==r&&(o=h),r=l;break}}catch{}let c=n.filter(l=>l._shouldAllowMigration);return!r._shouldAllowMigration||!c.length?new s(r,e,i):(r=c[0],o&&await r._set(a,o.toJSON()),await Promise.all(t.map(async l=>{if(l!==r)try{await l._remove(a)}catch{}})),new s(r,e,i))}};function Qh(s){let e=s.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Td(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(wd(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Cd(e))return"Blackberry";if(Id(e))return"Webos";if(Ed(e))return"Safari";if((e.includes("chrome/")||Md(e))&&!e.includes("edge/"))return"Chrome";if(Ad(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,i=s.match(t);if(i?.length===2)return i[1]}return"Other"}function wd(s=ut()){return/firefox\//i.test(s)}function Ed(s=ut()){let e=s.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Md(s=ut()){return/crios\//i.test(s)}function Td(s=ut()){return/iemobile/i.test(s)}function Ad(s=ut()){return/android/i.test(s)}function Cd(s=ut()){return/blackberry/i.test(s)}function Id(s=ut()){return/webos/i.test(s)}function gl(s=ut()){return/iphone|ipad|ipod/i.test(s)||/macintosh/i.test(s)&&/mobile/i.test(s)}function Nv(s=ut()){return gl(s)&&!!window.navigator?.standalone}function Uv(){return Ch()&&document.documentMode===10}function Rd(s=ut()){return gl(s)||Ad(s)||Id(s)||Cd(s)||/windows phone/i.test(s)||Td(s)}function Pd(s,e=[]){let t;switch(s){case"Browser":t=Qh(ut());break;case"Worker":t=`${Qh(ut())}-${s}`;break;default:t=s}let i=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Ui}/${i}`}var el=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let i=r=>new Promise((a,o)=>{try{let c=e(r);a(c)}catch(c){o(c)}});i.onAbort=t,this.queue.push(i);let n=this.queue.length-1;return()=>{this.queue[n]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let i of this.queue)await i(e),i.onAbort&&t.push(i.onAbort)}catch(i){t.reverse();for(let n of t)try{n()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:i?.message})}}};async function Ov(s,e={}){return ht(s,"GET","/v2/passwordPolicy",it(s,e))}var kv=6,tl=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??kv,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let i=this.customStrengthOptions.minPasswordLength,n=this.customStrengthOptions.maxPasswordLength;i&&(t.meetsMinPasswordLength=e.length>=i),n&&(t.meetsMaxPasswordLength=e.length<=n)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let i;for(let n=0;n<e.length;n++)i=e.charAt(n),this.updatePasswordCharacterOptionsStatuses(t,i>="a"&&i<="z",i>="A"&&i<="Z",i>="0"&&i<="9",this.allowedNonAlphanumericCharacters.includes(i))}updatePasswordCharacterOptionsStatuses(e,t,i,n,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=i)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=n)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}};var nl=class{constructor(e,t,i,n){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=i,this.config=n,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new oa(this),this.idTokenSubscription=new oa(this),this.beforeStateQueue=new el(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=gd,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=n.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=gn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await Sr.create(this,e)}catch(i){Zs(`Failed to initialize persistence: ${i}`),this.persistenceManager=await Sr.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(i){Zs(`Failed to initialize current user: ${i}`),await this.directlySetCurrentUser(null).catch(()=>{})}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await ra(this,{idToken:e}),i=await kn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(i)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Ot(this.app)){let r=this.app.settings.authIdToken;return r?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(r).then(a,a))}):this.directlySetCurrentUser(null)}let t=await this.assertedPersistence.getCurrentUser(),i=t,n=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let r=this.redirectUser?._redirectEventId,a=i?._redirectEventId,o=await this.tryRedirectSignIn(e);(!r||r===a)&&o?.user&&(i=o.user,n=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(n)try{await this.beforeStateQueue.runMiddleware(i)}catch(r){i=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(r))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return me(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await sa(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Ev()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ot(this.app))return Promise.reject(Kn(this));let t=e?fn(e):null;return t&&me(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&me(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ot(this.app)?Promise.reject(Kn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ot(this.app)?Promise.reject(Kn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(gn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await Ov(this),t=new tl(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new dn("auth","Firebase",e())}onAuthStateChanged(e,t,i){return this.registerStateListener(this.authStateSubscription,e,t,i)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,i){return this.registerStateListener(this.idTokenSubscription,e,t,i)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let i=this.onAuthStateChanged(()=>{i(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),i={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(i.tenantId=this.tenantId),await Lv(this,i)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let i=await this.getOrInitRedirectPersistenceManager(t);return e===null?i.removeCurrentUser():i.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&gn(e)||this._popupRedirectResolver;me(t,this,"argument-error"),this.redirectPersistenceManager=await Sr.create(this,[gn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,i,n){if(this._deleted)return()=>{};let r=typeof t=="function"?t:t.next.bind(t),a=!1,o=this._isInitialized?Promise.resolve():this._initializationPromise;if(me(o,this,"internal-error"),o.then(()=>{a||r(this.currentUser)}).catch(c=>{if(!a)if(typeof t!="function"&&t.error)t.error(c);else if(i)i(c);else throw c}),typeof t=="function"){let c=e.addObserver(t,i,n);return()=>{a=!0,c()}}else{let c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e){if(this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,this.persistenceManager)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(t){let i=t?.message||String(t),n=Ea(this,"internal-error",`An internal AuthError has occurred: ${i}`);throw n.customData={originalError:t},n}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return me(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Pd(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let i=await this._getAppCheckToken();return i&&(e["X-Firebase-AppCheck"]=i),e}async _getAppCheckToken(){if(Ot(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Zs(`Error while retrieving App Check token: ${e.error}`),e?.token}};function si(s){return fn(s)}var oa=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Dh(t=>this.observer=t)}get next(){return me(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var Ma={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Fv(s){Ma=s}function Dd(s){return Ma.loadJS(s)}function Bv(){return Ma.recaptchaEnterpriseScript}function zv(){return Ma.gapiScript}function Ld(s){return`__${s}${Math.floor(Math.random()*1e6)}`}var il=class{constructor(){this.enterprise=new rl}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},rl=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var Vv="recaptcha-enterprise",wr="NO_RECAPTCHA",ed="onFirebaseAuthREInstanceReady",Ar=class s{constructor(e){this.type=Vv,this.auth=si(e)}async verify(e="verify",t=!1){async function i(r){if(!t){if(r.tenantId==null&&r._agentRecaptchaConfig!=null)return r._agentRecaptchaConfig.siteKey;if(r.tenantId!=null&&r._tenantRecaptchaConfigs[r.tenantId]!==void 0)return r._tenantRecaptchaConfigs[r.tenantId].siteKey}return new Promise(async(a,o)=>{yd(r,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)o(new Error("recaptcha Enterprise site key undefined"));else{let l=new ia(c);return r.tenantId==null?r._agentRecaptchaConfig=l:r._tenantRecaptchaConfigs[r.tenantId]=l,a(l.siteKey)}}).catch(c=>{o(c)})})}function n(r,a,o){let c=window.grecaptcha;Jh(c)?c.enterprise.ready(()=>{c.enterprise.execute(r,{action:e}).then(l=>{a(l)}).catch(()=>{a(wr)})}):o(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new il().execute("siteKey",{action:"verify"}):new Promise((r,a)=>{i(this.auth).then(async o=>{if(!t&&Jh(window.grecaptcha)&&s.scriptInjectionDeferred)await s.scriptInjectionDeferred.promise,n(o,r,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=Bv();c.length!==0&&(c+=o+`&onload=${ed}`),s.scriptInjectionDeferred=new Ii,window[ed]=()=>{s.scriptInjectionDeferred?.resolve()},Dd(c).then(()=>s.scriptInjectionDeferred?.promise).then(()=>{n(o,r,a)}).catch(l=>{a(l)})}}).catch(o=>{a(o)})})}};Ar.scriptInjectionDeferred=null;async function vr(s,e,t,i=!1,n=!1){let r=new Ar(s),a;if(n)a=wr;else try{a=await r.verify(t)}catch{a=await r.verify(t,!0)}let o={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in o){let c=o.phoneEnrollmentInfo.phoneNumber,l=o.phoneEnrollmentInfo.recaptchaToken;Object.assign(o,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in o){let c=o.phoneSignInInfo.recaptchaToken;Object.assign(o,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return o}return i?Object.assign(o,{captchaResp:a}):Object.assign(o,{captchaResponse:a}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function Er(s,e,t,i,n){if(n==="EMAIL_PASSWORD_PROVIDER")if(s._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let r=await vr(s,e,t,t==="getOobCode");return i(s,r)}else return i(s,e).catch(async r=>{if(r.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await vr(s,e,t,t==="getOobCode");return i(s,a)}else return Promise.reject(r)});else if(n==="PHONE_PROVIDER")if(s._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let r=await vr(s,e,t);return i(s,r).catch(async a=>{if(s._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let o=await vr(s,e,t,!1,!0);return i(s,o)}return Promise.reject(a)})}else{let r=await vr(s,e,t,!1,!0);return i(s,r)}else return Promise.reject(n+" provider is not supported.")}async function Gv(s){let e=si(s),t=await yd(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),i=new ia(t);e.tenantId==null?e._agentRecaptchaConfig=i:e._tenantRecaptchaConfigs[e.tenantId]=i,i.isAnyProviderEnabled()&&new Ar(e).verify()}function Nd(s,e){let t=Hc(s,"auth");if(t.isInitialized()){let n=t.getImmediate(),r=t.getOptions();if(Nn(r,e??{}))return n;Tt(n,"already-initialized")}return t.initialize({options:e})}function Hv(s,e){let t=e?.persistence||[],i=(Array.isArray(t)?t:[t]).map(gn);e?.errorMap&&s._updateErrorMap(e.errorMap),s._initializeWithPersistence(i,e?.popupRedirectResolver)}function Ud(s,e,t){let i=si(s);me(/^https?:\/\//.test(e),i,"invalid-emulator-scheme");let n=!!t?.disableWarnings,r=Od(e),{host:a,port:o}=Wv(e),c=o===null?"":`:${o}`,l={url:`${r}//${a}${c}/`},u=Object.freeze({host:a,port:o,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:n})});if(!i._canInitEmulator){me(i.config.emulator&&i.emulatorConfig,i,"emulator-config-failed"),me(Nn(l,i.config.emulator)&&Nn(u,i.emulatorConfig),i,"emulator-config-failed");return}i.config.emulator=l,i.emulatorConfig=u,i.settings.appVerificationDisabledForTesting=!0,Ws(a)?Lh(`${r}//${a}${c}`):n||Xv()}function Od(s){let e=s.indexOf(":");return e<0?"":s.substr(0,e+1)}function Wv(s){let e=Od(s),t=/(\/\/)?([^?#/]+)/.exec(s.substr(e.length));if(!t)return{host:"",port:null};let i=t[2].split("@").pop()||"",n=/^(\[[^\]]+\])(:|$)/.exec(i);if(n){let r=n[1];return{host:r,port:td(i.substr(r.length+1))}}else{let[r,a]=i.split(":");return{host:r,port:td(a)}}}function td(s){if(!s)return null;let e=Number(s);return isNaN(e)?null:e}function Xv(){function s(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",s):s())}var Qn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Zt("not implemented")}_getIdTokenResponse(e){return Zt("not implemented")}_linkToIdToken(e,t){return Zt("not implemented")}_getReauthenticationResolver(e){return Zt("not implemented")}};async function qv(s,e){return ht(s,"POST","/v1/accounts:signUp",e)}async function Yv(s,e){return ri(s,"POST","/v1/accounts:signInWithPassword",it(s,e))}async function jv(s,e){return ri(s,"POST","/v1/accounts:signInWithEmailLink",it(s,e))}async function Zv(s,e){return ri(s,"POST","/v1/accounts:signInWithEmailLink",it(s,e))}var Cr=class s extends Qn{constructor(e,t,i,n=null){super("password",i),this._email=e,this._password=t,this._tenantId=n}static _fromEmailAndPassword(e,t){return new s(e,t,"password")}static _fromEmailAndCode(e,t,i=null){return new s(e,t,"emailLink",i)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Er(e,t,"signInWithPassword",Yv,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return jv(e,{email:this._email,oobCode:this._password});default:Tt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let i={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Er(e,i,"signUpPassword",qv,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Zv(e,{idToken:t,email:this._email,oobCode:this._password});default:Tt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function Oi(s,e){return ri(s,"POST","/v1/accounts:signInWithIdp",it(s,e))}var Jv="http://localhost",ei=class s extends Qn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new s(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Tt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:i,signInMethod:n,...r}=t;if(!i||!n)return null;let a=new s(i,n);return a.idToken=r.idToken||void 0,a.accessToken=r.accessToken||void 0,a.secret=r.secret,a.nonce=r.nonce,a.pendingToken=r.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Oi(e,t)}_linkToIdToken(e,t){let i=this.buildRequest();return i.idToken=t,Oi(e,i)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Oi(e,t)}buildRequest(){let e={requestUri:Jv,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Ri(t)}return e}};async function nd(s,e){return ht(s,"POST","/v1/accounts:sendVerificationCode",it(s,e))}async function Kv(s,e){return ri(s,"POST","/v1/accounts:signInWithPhoneNumber",it(s,e))}async function $v(s,e){let t=await ri(s,"POST","/v1/accounts:signInWithPhoneNumber",it(s,e));if(t.temporaryProof)throw yr(s,"account-exists-with-different-credential",t);return t}var Qv={USER_NOT_FOUND:"user-not-found"};async function ey(s,e){let t={...e,operation:"REAUTH"};return ri(s,"POST","/v1/accounts:signInWithPhoneNumber",it(s,t),Qv)}var Ir=class s extends Qn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new s({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new s({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return Kv(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return $v(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return ey(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:i,verificationCode:n}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:i,code:n}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:i,phoneNumber:n,temporaryProof:r}=e;return!i&&!t&&!n&&!r?null:new s({verificationId:t,verificationCode:i,phoneNumber:n,temporaryProof:r})}};function ty(s){switch(s){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function ny(s){let e=Pi(Di(s)).link,t=e?Pi(Di(e)).deep_link_id:null,i=Pi(Di(s)).deep_link_id;return(i?Pi(Di(i)).link:null)||i||t||e||s}var ca=class s{constructor(e){let t=Pi(Di(e)),i=t.apiKey??null,n=t.oobCode??null,r=ty(t.mode??null);me(i&&n&&r,"argument-error"),this.apiKey=i,this.operation=r,this.code=n,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=ny(e);try{return new s(t)}catch{return null}}};var ki=class s{constructor(){this.providerId=s.PROVIDER_ID}static credential(e,t){return Cr._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let i=ca.parseLink(t);return me(i,"argument-error"),Cr._fromEmailAndCode(e,i.code,i.tenantId)}};ki.PROVIDER_ID="password";ki.EMAIL_PASSWORD_SIGN_IN_METHOD="password";ki.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var Rr=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var ti=class extends Rr{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var Pr=class s extends ti{constructor(){super("facebook.com")}static credential(e){return ei._fromParams({providerId:s.PROVIDER_ID,signInMethod:s.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return s.credentialFromTaggedObject(e)}static credentialFromError(e){return s.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return s.credential(e.oauthAccessToken)}catch{return null}}};Pr.FACEBOOK_SIGN_IN_METHOD="facebook.com";Pr.PROVIDER_ID="facebook.com";var ni=class s extends ti{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return ei._fromParams({providerId:s.PROVIDER_ID,signInMethod:s.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return s.credentialFromTaggedObject(e)}static credentialFromError(e){return s.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:i}=e;if(!t&&!i)return null;try{return s.credential(t,i)}catch{return null}}};ni.GOOGLE_SIGN_IN_METHOD="google.com";ni.PROVIDER_ID="google.com";var Dr=class s extends ti{constructor(){super("github.com")}static credential(e){return ei._fromParams({providerId:s.PROVIDER_ID,signInMethod:s.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return s.credentialFromTaggedObject(e)}static credentialFromError(e){return s.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return s.credential(e.oauthAccessToken)}catch{return null}}};Dr.GITHUB_SIGN_IN_METHOD="github.com";Dr.PROVIDER_ID="github.com";var Lr=class s extends ti{constructor(){super("twitter.com")}static credential(e,t){return ei._fromParams({providerId:s.PROVIDER_ID,signInMethod:s.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return s.credentialFromTaggedObject(e)}static credentialFromError(e){return s.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:i}=e;if(!t||!i)return null;try{return s.credential(t,i)}catch{return null}}};Lr.TWITTER_SIGN_IN_METHOD="twitter.com";Lr.PROVIDER_ID="twitter.com";var Nr=class s{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,i,n=!1){let r=await kn._fromIdTokenResponse(e,i,n),a=id(i);return new s({user:r,providerId:a,_tokenResponse:i,operationType:t})}static async _forOperation(e,t,i){await e._updateTokensIfNecessary(i,!0);let n=id(i);return new s({user:e,providerId:n,_tokenResponse:i,operationType:t})}};function id(s){return s.providerId?s.providerId:"phoneNumber"in s?"phone":null}var sl=class s extends Ut{constructor(e,t,i,n){super(t.code,t.message),this.operationType=i,this.user=n,Object.setPrototypeOf(this,s.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:i}}static _fromErrorAndOperation(e,t,i,n){return new s(e,t,i,n)}};function kd(s,e,t,i){return(e==="reauthenticate"?t._getReauthenticationResolver(s):t._getIdTokenResponse(s)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?sl._fromErrorAndOperation(s,r,e,i):r})}async function iy(s,e,t=!1){let i=await Mr(s,e._linkToIdToken(s.auth,await s.getIdToken()),t);return Nr._forOperation(s,"link",i)}async function ry(s,e,t=!1){let{auth:i}=s;if(Ot(i.app))return Promise.reject(Kn(i));let n="reauthenticate";try{let r=await Mr(s,kd(i,n,e,s),t);me(r.idToken,i,"internal-error");let a=ml(r.idToken);me(a,i,"internal-error");let{sub:o}=a;return me(s.uid===o,i,"user-mismatch"),Nr._forOperation(s,n,r)}catch(r){throw r?.code==="auth/user-not-found"&&Tt(i,"user-mismatch"),r}}async function sy(s,e,t=!1){if(Ot(s.app))return Promise.reject(Kn(s));let i="signIn",n=await kd(s,i,e),r=await Nr._fromIdTokenResponse(s,i,n);return t||await s._updateCurrentUser(r.user),r}function Fd(s,e,t,i){return fn(s).onIdTokenChanged(e,t,i)}function Bd(s,e,t){return fn(s).beforeAuthStateChanged(e,t)}function _l(s,e,t,i){return fn(s).onAuthStateChanged(e,t,i)}function rd(s,e){return ht(s,"POST","/v2/accounts/mfaEnrollment:start",it(s,e))}function ay(s,e){return ht(s,"POST","/v2/accounts/mfaEnrollment:finalize",it(s,e))}function oy(s,e){return ht(s,"POST","/v2/accounts/mfaEnrollment:start",it(s,e))}function cy(s,e){return ht(s,"POST","/v2/accounts/mfaEnrollment:finalize",it(s,e))}var la="__sak";var ua=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(la,"1"),this.storage.removeItem(la),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var ly=1e3,uy=10,ha=class extends ua{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Rd(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let i=this.storage.getItem(t),n=this.localCache[t];i!==n&&e(t,n,i)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,o,c)=>{this.notifyListeners(a,c)});return}let i=e.key;t?this.detachListener():this.stopPolling();let n=()=>{let a=this.storage.getItem(i);!t&&this.localCache[i]===a||this.notifyListeners(i,a)},r=this.storage.getItem(i);Uv()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(n,uy):n()}notifyListeners(e,t){this.localCache[e]=t;let i=this.listeners[e];if(i)for(let n of Array.from(i))n(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,i)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:i}),!0)})},ly)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};ha.type="LOCAL";var zd=ha;var hy=1e3;function qc(s){let e=s.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function Yc(s){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${s.split(":")[3]}`}var al=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Yc(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:qc(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let i=Yc(e);document.cookie=`${i}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let i=Yc(e);if(window.cookieStore){let o=(l=>{let u=l.changed.find(f=>f.name===i);u&&t(u.value),l.deleted.find(f=>f.name===i)&&t(null)}),c=()=>window.cookieStore.removeEventListener("change",o);return this.listenerUnsubscribes.set(t,c),window.cookieStore.addEventListener("change",o)}let n=qc(i),r=setInterval(()=>{let o=qc(i);o!==n&&(t(o),n=o)},hy),a=()=>clearInterval(r);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let i=this.listenerUnsubscribes.get(t);i&&(i(),this.listenerUnsubscribes.delete(t))}};al.type="COOKIE";var da=class extends ua{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};da.type="SESSION";var vl=da;function dy(s){return Promise.all(s.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var fa=class s{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(n=>n.isListeningto(e));if(t)return t;let i=new s(e);return this.receivers.push(i),i}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:i,eventType:n,data:r}=t.data,a=this.handlersMap[n];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:i,eventType:n});let o=Array.from(a).map(async l=>l(t.origin,r)),c=await dy(o);t.ports[0].postMessage({status:"done",eventId:i,eventType:n,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};fa.receivers=[];function yl(s="",e=10){let t="";for(let i=0;i<e;i++)t+=Math.floor(Math.random()*10);return s+t}var ol=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,i=50){let n=typeof MessageChannel<"u"?new MessageChannel:null;if(!n)throw new Error("connection_unavailable");let r,a;return new Promise((o,c)=>{let l=yl("",20);n.port1.start();let u=setTimeout(()=>{c(new Error("unsupported_event"))},i);a={messageChannel:n,onMessage(h){let f=h;if(f.data.eventId===l)switch(f.data.status){case"ack":clearTimeout(u),r=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),o(f.data.response);break;default:clearTimeout(u),clearTimeout(r),c(new Error("invalid_response"));break}}},this.handlers.add(a),n.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[n.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};function Jt(){return window}function fy(s){Jt().location.href=s}function Vd(){return typeof Jt().WorkerGlobalScope<"u"&&typeof Jt().importScripts=="function"}async function py(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function my(){return navigator?.serviceWorker?.controller||null}function gy(){return Vd()?self:null}var Gd="firebaseLocalStorageDb",_y=1,pa="firebaseLocalStorage",Hd="fbase_key",ii=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Ta(s,e){return s.transaction([pa],e?"readwrite":"readonly").objectStore(pa)}function vy(){let s=indexedDB.deleteDatabase(Gd);return new ii(s).toPromise()}function Wd(){let s=indexedDB.open(Gd,_y);return new Promise((e,t)=>{s.addEventListener("error",()=>{t(s.error)}),s.addEventListener("upgradeneeded",()=>{let i=s.result;try{i.createObjectStore(pa,{keyPath:Hd})}catch(n){t(n)}}),s.addEventListener("success",async()=>{let i=s.result;i.objectStoreNames.contains(pa)?e(i):(i.close(),await vy(),e(await Wd()))})})}async function sd(s,e,t){let i=Ta(s,!0).put({[Hd]:e,value:t});return new ii(i).toPromise()}async function yy(s,e){let t=Ta(s,!1).get(e),i=await new ii(t).toPromise();return i===void 0?null:i.value}function ad(s,e){let t=Ta(s,!0).delete(e);return new ii(t).toPromise()}var xy=800,by=3,ma=class{registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow))}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow))}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopPolling(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&(this.isClosing=!1,Object.keys(this.listeners).length>0&&this.startPolling())},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.dbPromise?this.dbPromise:(this.dbPromise=Wd(),this.dbPromise.catch(()=>{this.dbPromise=null}),this.dbPromise)}async _withRetries(e){let t=0;for(;;)try{let i=await this._openDb();return await e(i)}catch(i){if(t++>by)throw i;if(this.dbPromise){let n=this.dbPromise;this.dbPromise=null;try{(await n).close()}catch{}}}}async initializeServiceWorkerMessaging(){return Vd()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=fa._getInstance(gy()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await py(),!this.activeServiceWorker)return;this.sender=new ol(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||my()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{return indexedDB?(await this._withRetries(async e=>{await sd(e,la,"1"),await ad(e,la)}),!0):!1}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(i=>sd(i,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(i=>yy(i,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>ad(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){if(this.isClosing)return[];try{let e=await this._withRetries(n=>{let r=Ta(n,!1).getAll();return new ii(r).toPromise()});if(this.isClosing)return[];if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],i=new Set;if(e.length!==0)for(let{fbase_key:n,value:r}of e)i.add(n),JSON.stringify(this.localCache[n])!==JSON.stringify(r)&&(this.notifyListeners(n,r),t.push(n));for(let n of Object.keys(this.localCache))this.localCache[n]&&!i.has(n)&&(this.notifyListeners(n,null),t.push(n));return t}catch(e){return this.isClosing||Zs(`Firebase Auth cross-tab polling failed with error: ${e}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let i=this.listeners[e];if(i)for(let n of Array.from(i))n(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),xy)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.startPolling(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopPolling(),this.unregisterLifecycleListeners())}};ma.type="LOCAL";var Xd=ma;function od(s,e){return ht(s,"POST","/v2/accounts/mfaSignIn:start",it(s,e))}function Sy(s,e){return ht(s,"POST","/v2/accounts/mfaSignIn:finalize",it(s,e))}function wy(s,e){return ht(s,"POST","/v2/accounts/mfaSignIn:finalize",it(s,e))}var MT=Ld("rcb"),TT=new $n(3e4,6e4);var $s="recaptcha";async function Ey(s,e,t){if(!s._getRecaptchaConfig())try{await Gv(s)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof e=="string"?i={phoneNumber:e}:i=e,"session"in i){let n=i.session;if("phoneNumber"in i){me(n.type==="enroll",s,"internal-error");let r={idToken:n.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Er(s,r,"mfaSmsEnrollment",async(l,u)=>{if(u.phoneEnrollmentInfo.captchaResponse===wr){me(t?.type===$s,l,"argument-error");let h=await jc(l,u,t);return rd(l,h)}return rd(l,u)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{me(n.type==="signin",s,"internal-error");let r=i.multiFactorHint?.uid||i.multiFactorUid;me(r,s,"missing-multi-factor-info");let a={mfaPendingCredential:n.credential,mfaEnrollmentId:r,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Er(s,a,"mfaSmsSignIn",async(u,h)=>{if(h.phoneSignInInfo.captchaResponse===wr){me(t?.type===$s,u,"argument-error");let f=await jc(u,h,t);return od(u,f)}return od(u,h)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).phoneResponseInfo.sessionInfo}}else{let n={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Er(s,n,"sendVerificationCode",async(c,l)=>{if(l.captchaResponse===wr){me(t?.type===$s,c,"argument-error");let u=await jc(c,l,t);return nd(c,u)}return nd(c,l)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).sessionInfo}}finally{t?._reset()}}async function jc(s,e,t){me(t.type===$s,s,"argument-error");let i=await t.verify();me(typeof i=="string",s,"argument-error");let n={...e};if("phoneEnrollmentInfo"in n){let r=n.phoneEnrollmentInfo.phoneNumber,a=n.phoneEnrollmentInfo.captchaResponse,o=n.phoneEnrollmentInfo.clientType,c=n.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(n,{phoneEnrollmentInfo:{phoneNumber:r,recaptchaToken:i,captchaResponse:a,clientType:o,recaptchaVersion:c}}),n}else if("phoneSignInInfo"in n){let r=n.phoneSignInInfo.captchaResponse,a=n.phoneSignInInfo.clientType,o=n.phoneSignInInfo.recaptchaVersion;return Object.assign(n,{phoneSignInInfo:{recaptchaToken:i,captchaResponse:r,clientType:a,recaptchaVersion:o}}),n}else return Object.assign(n,{recaptchaToken:i}),n}var Ur=class s{constructor(e){this.providerId=s.PROVIDER_ID,this.auth=si(e)}verifyPhoneNumber(e,t){return Ey(this.auth,e,fn(t))}static credential(e,t){return Ir._fromVerification(e,t)}static credentialFromResult(e){let t=e;return s.credentialFromTaggedObject(t)}static credentialFromError(e){return s.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:i}=e;return t&&i?Ir._fromTokenResponse(t,i):null}};Ur.PROVIDER_ID="phone";Ur.PHONE_SIGN_IN_METHOD="phone";function qd(s,e){return e?gn(e):(me(s._popupRedirectResolver,s,"argument-error"),s._popupRedirectResolver)}var Or=class extends Qn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Oi(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Oi(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Oi(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function My(s){return sy(s.auth,new Or(s),s.bypassAuthState)}function Ty(s){let{auth:e,user:t}=s;return me(t,e,"internal-error"),ry(t,new Or(s),s.bypassAuthState)}async function Ay(s){let{auth:e,user:t}=s;return me(t,e,"internal-error"),iy(t,new Or(s),s.bypassAuthState)}var ga=class{constructor(e,t,i,n,r=!1){this.auth=e,this.resolver=i,this.user=n,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(i){this.reject(i)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:i,postBody:n,tenantId:r,error:a,type:o}=e;if(a){this.reject(a);return}let c={auth:this.auth,requestUri:t,sessionId:i,tenantId:r||void 0,postBody:n||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(o)(c))}catch(l){this.reject(l)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return My;case"linkViaPopup":case"linkViaRedirect":return Ay;case"reauthViaPopup":case"reauthViaRedirect":return Ty;default:Tt(this.auth,"internal-error")}}resolve(e){_n(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){_n(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var Cy=new $n(2e3,1e4);async function xl(s,e,t){if(Ot(s.app))return Promise.reject(kt(s,"operation-not-supported-in-this-environment"));let i=si(s);bv(s,e,Rr);let n=qd(i,t);return new _a(i,"signInViaPopup",e,n).executeNotNull()}var _a=class s extends ga{constructor(e,t,i,n,r){super(e,t,n,r),this.provider=i,this.authWindow=null,this.pollId=null,s.currentPopupAction&&s.currentPopupAction.cancel(),s.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return me(e,this.auth,"internal-error"),e}async onExecution(){_n(this.filter.length===1,"Popup operations only handle one event");let e=yl();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(kt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(kt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,s.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(kt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Cy.get())};e()}};_a.currentPopupAction=null;var Iy="pendingRedirect",Qs=new Map,cl=class extends ga{constructor(e,t,i=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,i),this.eventId=null}async execute(){let e=Qs.get(this.auth._key());if(!e){try{let i=await Ry(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(i)}catch(t){e=()=>Promise.reject(t)}Qs.set(this.auth._key(),e)}return this.bypassAuthState||Qs.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function Ry(s,e){let t=Ly(e),i=Dy(s);if(!await i._isAvailable())return!1;let n=await i._get(t)==="true";return await i._remove(t),n}function Py(s,e){Qs.set(s._key(),e)}function Dy(s){return gn(s._redirectPersistence)}function Ly(s){return Ks(Iy,s.config.apiKey,s.name)}async function Ny(s,e,t=!1){if(Ot(s.app))return Promise.reject(Kn(s));let i=si(s),n=qd(i,e),a=await new cl(i,n,t).execute();return a&&!t&&(delete a.user._redirectEventId,await i._persistUserIfCurrent(a.user),await i._setRedirectUser(null,e)),a}var Uy=600*1e3,ll=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(i=>{this.isEventForConsumer(e,i)&&(t=!0,this.sendToConsumer(e,i),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Oy(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!Yd(e)){let i=e.error.code?.split("auth/")[1]||"internal-error";t.onError(kt(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let i=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&i}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Uy&&this.cachedEventUids.clear(),this.cachedEventUids.has(cd(e))}saveEventToCache(e){this.cachedEventUids.add(cd(e)),this.lastProcessedEventTime=Date.now()}};function cd(s){return[s.type,s.eventId,s.sessionId,s.tenantId].filter(e=>e).join("-")}function Yd({type:s,error:e}){return s==="unknown"&&e?.code==="auth/no-auth-event"}function Oy(s){switch(s.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Yd(s);default:return!1}}async function ky(s,e={}){return ht(s,"GET","/v1/projects",e)}var Fy=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,By=/^https?/;async function zy(s){if(s.config.emulator)return;let{authorizedDomains:e}=await ky(s);for(let t of e)try{if(Vy(t))return}catch{}Tt(s,"unauthorized-domain")}function Vy(s){let e=Jc(),{protocol:t,hostname:i}=new URL(e);if(s.startsWith("chrome-extension://")){let a=new URL(s);return a.hostname===""&&i===""?t==="chrome-extension:"&&s.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===i}if(!By.test(t))return!1;if(Fy.test(s))return i===s;let n=s.replace(/\./g,"\\.");return new RegExp("^(.+\\."+n+"|"+n+")$","i").test(i)}var Gy=new $n(3e4,6e4);function ld(){let s=Jt().___jsl;if(s?.H){for(let e of Object.keys(s.H))if(s.H[e].r=s.H[e].r||[],s.H[e].L=s.H[e].L||[],s.H[e].r=[...s.H[e].L],s.CP)for(let t=0;t<s.CP.length;t++)s.CP[t]=null}}function Hy(s){return new Promise((e,t)=>{function i(){ld(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{ld(),t(kt(s,"network-request-failed"))},timeout:Gy.get()})}if(Jt().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(Jt().gapi?.load)i();else{let n=Ld("iframefcb");return Jt()[n]=()=>{gapi.load?i():t(kt(s,"network-request-failed"))},Dd(`${zv()}?onload=${n}`).catch(r=>t(r))}}).catch(e=>{throw ea=null,e})}var ea=null;function Wy(s){return ea=ea||Hy(s),ea}var Xy=new $n(5e3,15e3),qy="__/auth/iframe",Yy="emulator/auth/iframe",jy={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Zy=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Jy(s){let e=s.config;me(e.authDomain,s,"auth-domain-config-required");let t=e.emulator?pl(e,Yy):`https://${s.config.authDomain}/${qy}`,i={apiKey:e.apiKey,appName:s.name,v:Ui},n=Zy.get(s.config.apiHost);n&&(i.eid=n);let r=s._getFrameworks();return r.length&&(i.fw=r.join(",")),`${t}?${Ri(i).slice(1)}`}async function Ky(s){let e=await Wy(s),t=Jt().gapi;return me(t,s,"internal-error"),e.open({where:document.body,url:Jy(s),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:jy,dontclear:!0},i=>new Promise(async(n,r)=>{await i.restyle({setHideOnLeave:!1});let a=kt(s,"network-request-failed"),o=Jt().setTimeout(()=>{r(a)},Xy.get());function c(){Jt().clearTimeout(o),n(i)}i.ping(c).then(c,()=>{r(a)})}))}var $y={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Qy=500,ex=600,tx="_blank",nx="http://localhost",va=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function ix(s,e,t,i=Qy,n=ex){let r=Math.max((window.screen.availHeight-n)/2,0).toString(),a=Math.max((window.screen.availWidth-i)/2,0).toString(),o="",c={...$y,width:i.toString(),height:n.toString(),top:r,left:a},l=ut().toLowerCase();t&&(o=Md(l)?tx:t),wd(l)&&(e=e||nx,c.scrollbars="yes");let u=Object.entries(c).reduce((f,[d,p])=>`${f}${d}=${p},`,"");if(Nv(l)&&o!=="_self")return rx(e||"",o),new va(null);let h=window.open(e||"",o,u);me(h,s,"popup-blocked");try{h.focus()}catch{}return new va(h)}function rx(s,e){let t=document.createElement("a");t.href=s,t.target=e;let i=document.createEvent("MouseEvent");i.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(i)}var sx="__/auth/handler",ax="emulator/auth/handler",ox=encodeURIComponent("fac");async function ud(s,e,t,i,n,r){me(s.config.authDomain,s,"auth-domain-config-required"),me(s.config.apiKey,s,"invalid-api-key");let a={apiKey:s.config.apiKey,appName:s.name,authType:t,redirectUrl:i,v:Ui,eventId:n};if(e instanceof Rr){e.setDefaultLanguage(s.languageCode),a.providerId=e.providerId||"",Ph(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[u,h]of Object.entries(r||{}))a[u]=h}if(e instanceof ti){let u=e.getScopes().filter(h=>h!=="");u.length>0&&(a.scopes=u.join(","))}s.tenantId&&(a.tid=s.tenantId);let o=a;for(let u of Object.keys(o))o[u]===void 0&&delete o[u];let c=await s._getAppCheckToken(),l=c?`#${ox}=${encodeURIComponent(c)}`:"";return`${cx(s)}?${Ri(o).slice(1)}${l}`}function cx({config:s}){return s.emulator?pl(s,ax):`https://${s.authDomain}/${sx}`}var Zc="webStorageSupport",ul=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=vl,this._completeRedirectFn=Ny,this._overrideRedirectResult=Py}async _openPopup(e,t,i,n){_n(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");let r=await ud(e,t,i,Jc(),n);return ix(e,r,yl())}async _openRedirect(e,t,i,n){await this._originValidation(e);let r=await ud(e,t,i,Jc(),n);return fy(r),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:n,promise:r}=this.eventManagers[t];return n?Promise.resolve(n):(_n(r,"If manager is not set, promise should be"),r)}let i=this.initAndGetManager(e);return this.eventManagers[t]={promise:i},i.catch(()=>{delete this.eventManagers[t]}),i}async initAndGetManager(e){let t=await Ky(e),i=new ll(e);return t.register("authEvent",n=>(me(n?.authEvent,e,"invalid-auth-event"),{status:i.onEvent(n.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:i},this.iframes[e._key()]=t,i}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Zc,{type:Zc},n=>{let r=n?.[0]?.[Zc];r!==void 0&&t(!!r),Tt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=zy(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Rd()||Ed()||gl()}},jd=ul,ya=class{constructor(e){this.factorId=e}_process(e,t,i){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,i);case"signin":return this._finalizeSignIn(e,t.credential);default:return Zt("unexpected MultiFactorSessionType")}}},hl=class s extends ya{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new s(e)}_finalizeEnroll(e,t,i){return ay(e,{idToken:t,displayName:i,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Sy(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},xa=class{constructor(){}static assertion(e){return hl._fromCredential(e)}};xa.FACTOR_ID="phone";var ba=class{static assertionForEnrollment(e,t){return Sa._fromSecret(e,t)}static assertionForSignIn(e,t){return Sa._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;me(typeof t.user?.auth<"u","internal-error");let i=await oy(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return wa._fromStartTotpMfaEnrollmentResponse(i,t.user.auth)}};ba.FACTOR_ID="totp";var Sa=class s extends ya{constructor(e,t,i){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=i}static _fromSecret(e,t){return new s(t,void 0,e)}static _fromEnrollmentId(e,t){return new s(t,e)}async _finalizeEnroll(e,t,i){return me(typeof this.secret<"u",e,"argument-error"),cy(e,{idToken:t,displayName:i,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){me(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let i={verificationCode:this.otp};return wy(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:i})}},wa=class s{constructor(e,t,i,n,r,a,o){this.sessionInfo=a,this.auth=o,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=i,this.codeIntervalSeconds=n,this.enrollmentCompletionDeadline=r}static _fromStartTotpMfaEnrollmentResponse(e,t){return new s(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let i=!1;return(js(e)||js(t))&&(i=!0),i&&(js(e)&&(e=this.auth.currentUser?.email||"unknownuser"),js(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function js(s){return typeof s>"u"||s?.length===0}var hd="@firebase/auth",dd="1.13.6";var dl=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(i=>{e(i?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){me(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function lx(s){switch(s){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function ux(s){Ni(new Yt("auth",(e,{options:t})=>{let i=e.getProvider("app").getImmediate(),n=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:a,authDomain:o}=i.options;me(a&&!a.includes(":"),"invalid-api-key",{appName:i.name});let c={apiKey:a,authDomain:o,clientPlatform:s,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Pd(s)},l=new nl(i,n,r,c);return Hv(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,i)=>{e.getProvider("auth-internal").initialize()})),Ni(new Yt("auth-internal",e=>{let t=si(e.getProvider("auth").getImmediate());return(i=>new dl(i))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Un(hd,dd,lx(s)),Un(hd,dd,"esm2020")}var hx=300,dx=Cc("authIdTokenMaxAge")||hx,fd=null,fx=s=>async e=>{let t=e&&await e.getIdTokenResult(),i=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(i&&i>dx)return;let n=t?.token;fd!==n&&(fd=n,await fetch(s,{method:n?"POST":"DELETE",headers:n?{Authorization:`Bearer ${n}`}:{}}))};function bl(s=qh()){let e=Hc(s,"auth");if(e.isInitialized())return e.getImmediate();let t=Nd(s,{popupRedirectResolver:jd,persistence:[Xd,zd,vl]}),i=Cc("authTokenSyncURL");if(i&&typeof isSecureContext=="boolean"&&isSecureContext){let r=new URL(i,location.origin);if(location.origin===r.origin){let a=fx(r.toString());Bd(t,a,()=>a(t.currentUser)),Fd(t,o=>a(o))}}let n=wh("auth");return n&&Ud(t,`http://${n}`),t}function px(){return document.getElementsByTagName("head")?.[0]??document}Fv({loadJS(s){return new Promise((e,t)=>{let i=document.createElement("script");i.setAttribute("src",s),i.onload=e,i.onerror=n=>{let r=kt("internal-error");r.customData=n,t(r)},i.type="text/javascript",i.charset="UTF-8",px().appendChild(i)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});ux("Browser");var El={apiKey:"AIzaSyAp4iRTfJ0jWBX5XcTiBAghdN_iCE0Ix4o",authDomain:"personal-web-journal.firebaseapp.com",projectId:"personal-web-journal",appId:"1:980592936593:web:18ffd45ee8756de2e8e130"},mx="personal-web-journal.firebasestorage.app",Ml=`https://firestore.googleapis.com/v1/projects/${El.projectId}/databases/(default)/documents`,Sl="star-cabin-books",Zd=bl(Wc(El)),Kt=null,Tl=!1,wl=new Set;_l(Zd,s=>{let e=Kt;Kt=s,Tl=!0,e&&!s&&caches.delete(Sl).catch(()=>{});for(let t of wl)t(s)});var Al=()=>Kt,Jd=()=>Tl?Kt?"signed-in":"signed-out":"starting";function Cl(s){return wl.add(s),Tl&&s(Kt),()=>wl.delete(s)}async function Kd(){let s=new ni;s.setCustomParameters({prompt:"select_account"});try{await xl(Zd,s)}catch(e){if(!/popup-closed|cancelled-popup/.test(e.code??""))throw e}}async function Aa(s,e={}){if(!Kt)throw Object.assign(new Error("Sign in to read"),{status:401});let t=await Kt.getIdToken(),i=await fetch(s,{...e,headers:{...e.headers||{},Authorization:`${e.firestore?"Bearer":"Firebase"} ${t}`}});if(!i.ok)throw Object.assign(new Error(`${i.status} ${i.statusText}`),{status:i.status});return i}async function gx(s){try{let t=(await(await Aa(`${Ml}/${Il(s)}?mask.fieldPaths=fileUrl`,{firestore:!0})).json()).fields?.fileUrl?.stringValue||"",i=/\/o\/([^?]+)/.exec(t);if(i)return decodeURIComponent(i[1])}catch(e){console.warn("Reading test: no fileUrl on the library record",s,e)}return`library/${Kt?.uid}/books/${s}.epub`}async function $d(s){let e=`https://books.star-cabin/${s}`;try{let r=await(await caches.open(Sl)).match(e);if(r&&Kt)return r.arrayBuffer()}catch{}let t=await gx(s),n=await(await Aa(`https://firebasestorage.googleapis.com/v0/b/${mx}/o/${encodeURIComponent(t)}?alt=media`)).arrayBuffer();try{await(await caches.open(Sl)).put(e,new Response(n.slice(0)))}catch{}return n}var Il=s=>`users/${Kt.uid}/library/${s}`;function Qd(s){if(s){if("stringValue"in s)return s.stringValue;if("integerValue"in s)return Number(s.integerValue);if("doubleValue"in s)return s.doubleValue;if("timestampValue"in s)return Date.parse(s.timestampValue);if("nullValue"in s)return null;if("mapValue"in s)return Object.fromEntries(Object.entries(s.mapValue.fields||{}).map(([e,t])=>[e,Qd(t)]))}}async function ef(s){let e=["title","percentage","currentChapter","currentCfi","lastRead","cabin"].map(n=>`mask.fieldPaths=${n}`).join("&"),i=(await(await Aa(`${Ml}/${Il(s)}?${e}`,{firestore:!0})).json()).fields||{};return Object.fromEntries(Object.entries(i).map(([n,r])=>[n,Qd(r)]))}async function tf(s,e,{keepalive:t=!1}={}){let i=Date.now(),n=o=>({stringValue:String(o??"")}),r=o=>({integerValue:String(Math.round(o))}),a={update:{name:`projects/${El.projectId}/databases/(default)/documents/${Il(s)}`,fields:{percentage:r(e.percentage),currentChapter:n(e.currentChapter),currentCfi:n(e.currentCfi),status:n(e.percentage>=99?"finished":"reading"),cabin:{mapValue:{fields:{s:r(e.cabin.s),c:r(e.cabin.c),size:r(e.cabin.size),at:r(i)}}}}},updateMask:{fieldPaths:["percentage","currentChapter","currentCfi","status","cabin"]},currentDocument:{exists:!0},updateTransforms:[{fieldPath:"lastRead",setToServerValue:"REQUEST_TIME"}]};return await Aa(`${Ml.replace(/\/documents$/,"")}/documents:commit`,{firestore:!0,method:"POST",keepalive:t,headers:{"Content-Type":"application/json"},body:JSON.stringify({writes:[a]})}),i}var ff=new URL("./literata-400.woff",import.meta.url).href,_x=new URL("./literata-400-italic.woff",import.meta.url).href,Ft=.16,At=.23,yn={top:.024,bottom:.03,inner:.02,outer:.017},ai=Ft-yn.inner-yn.outer,Ll=At/2-yn.top-.012,vx=At-yn.top-yn.bottom-.012,Ra=1.42,pf=6,nf=$o.degToRad(7),vn=[{key:"small",label:"Small",pt:12,em:.0042},{key:"medium",label:"Medium",pt:15,em:.0053},{key:"large",label:"Large",pt:18,em:.0064}],yx=new Ee("#f1e7d3"),rf=new Ee(2826522),mf=new Ee("#5a1f1b"),pe={size:1,held:!1,floor:!0,bookLight:!1,pickedAt:0,spread:0,status:"Opening the book\u2026"},Ne=null,st=[],Fi=null,Rl=new Map,sf=0,oi=null;function xx(){return new Promise(s=>{let e=()=>window.__room?s(window.__room):setTimeout(e,250);e()})}function af(s){let e=document.createElement("canvas");e.width=512,e.height=8;let t=e.getContext("2d");t.fillStyle="#"+yx.getHexString(),t.fillRect(0,0,e.width,e.height);let i=s?t.createLinearGradient(0,0,e.width*.22,0):t.createLinearGradient(e.width,0,e.width*.78,0);i.addColorStop(0,"rgba(70,45,25,0.38)"),i.addColorStop(.35,"rgba(70,45,25,0.12)"),i.addColorStop(1,"rgba(70,45,25,0)"),t.fillStyle=i,t.fillRect(0,0,e.width,e.height);let n=new sr(e);return n.colorSpace=vt,n}function of(s){return new qt({map:s,emissiveMap:s,emissive:new Ee(1,1,1),emissiveIntensity:0,roughness:.92,metalness:0})}function Ca(s,e){let t=new gr;return t.text=s,t.font=ff,t.color=rf,t.material=new qt({color:rf,roughness:1,metalness:0}),t.anchorX="left",t.anchorY="top",t.sdfGlyphSize=128,Object.assign(t,e),t}function gf(s){if(!s.italics.length)return null;let e={};for(let[t,i]of s.italics)e[t]={font:_x},i in e||(e[i]={font:null});return e}var _f=s=>({font:ff,fontSize:s,maxWidth:ai,lineHeight:Ra,textAlign:"justify",whiteSpace:"normal",overflowWrap:"break-word",anchorX:"left",anchorY:"top",sdfGlyphSize:128});function bx(s,e){return new Promise(t=>pc({..._f(e),text:s.text||" ",styleRanges:gf(s),includeCaretPositions:!0},t))}function cf(s){let e=`${Ne.key}|${s}`;return Rl.has(e)||Rl.set(e,Sx(s)),Rl.get(e)}async function Sx(s){let e=vn[s].em,t=e*Ra,i=performance.now(),n=[];for(let r of Ne.sections){let a=await bx(r,e),o=a.caretPositions,c=r.text.length,l=a.blockBounds,u=Math.max(1,Math.round((l[3]-l[1])/t)),h=new Int32Array(c),f=null;for(let p=0;p<c;p++){let m=o[p*4+2];f===null&&Number.isFinite(m)&&(f=m),h[p]=Number.isFinite(m)&&f!==null?Math.max(0,Math.round((f-m)/t)):p?h[p-1]:0}c&&(u=Math.max(u,h[c-1]+1));let d=new Int32Array(u).fill(-1);for(let p=c-1;p>=0;p--)d[h[p]]=p;for(let p=0;p<u;p++)d[p]<0&&(d[p]=p?d[p-1]:0);n.push({lines:u,lineStart:d,lineOfChar:h})}return{sections:n,ms:performance.now()-i}}function wx(s){let e=vn[s].em*Ra,t=Math.max(4,Math.floor(vx/e+.001)),i=[];return Ne.sections.forEach((n,r)=>{let a=Fi.sections[r].lines,o=n.heading?Math.max(2,t-pf):t;i.push({s:r,line:0,n:Math.min(o,a),first:!0});for(let c=o;c<a;c+=t)i.push({s:r,line:c,n:Math.min(t,a-c),first:!1})}),i}function lf(s){let e=Fi.sections[s.s];if(!e)return 0;let t=e.lineOfChar[Math.min(s.c,e.lineOfChar.length-1)]??0,i=0;for(let n=0;n<st.length;n++){let r=st[n];if(!(r.s<s.s)){if(r.s>s.s)break;r.line<=t&&(i=n)}}return i}function Ex(s){let e=st[Math.min(st.length-1,s*2)],t=st[s*2+1];return t&&t.s!==e.s&&t.first&&(e=t),{s:e.s,c:Fi.sections[e.s].lineStart[e.line]??0}}function uf(s,e){let t=Ca("",{..._f(vn[pe.size].em)});t.position.set(e,Ll,4e-4);let i=Ca("",{fontSize:.0085,maxWidth:ai,textAlign:"center",anchorX:"center",anchorY:"top",lineHeight:1.25});i.position.set(e+ai/2,Ll-.022,4e-4);let n=Ca("",{fontSize:.0027,letterSpacing:.18,anchorX:"center",anchorY:"alphabetic",fillOpacity:.7,maxWidth:ai,whiteSpace:"nowrap"});n.position.set(e+ai/2,At/2-(yn.top-.006),4e-4);let r=Ca("",{fontSize:.0029,anchorX:"center",anchorY:"alphabetic",fillOpacity:.75});return r.position.set(e+ai/2,-At/2+yn.bottom-.012,4e-4),s.add(t,i,n,r),{body:t,heading:i,head:n,folio:r,key:"",ready:!1,page:null,xLeft:e}}function Mx(s){let e=new In;e.name="ReadingLab_Book";let t=new qt({color:mf,roughness:.7}),i=new qt({color:new Ee("#e6d9bf"),roughness:.95}),n=new In,r=new In;n.rotation.y=nf,r.rotation.y=-nf,e.add(n,r);for(let[m,v]of[[n,-1],[r,1]]){let y=new Qe(new Xn(Ft,At,.012),i);y.position.set(v*Ft/2,0,-.0062);let x=new Qe(new Xn(Ft+.006,At+.012,.003),t);x.position.set(v*(Ft/2+.003),0,-.0138),m.add(y,x)}let a=new Qe(new Rn(.008,.008,At+.012,16,1,!0,Math.PI/2,Math.PI),t);a.position.set(0,0,-.012),a.rotation.y=Math.PI,e.add(a);let o=new Qe(new Xt(Ft,At),of(af(!1)));o.position.set(-Ft/2,0,1e-4),n.add(o);let c=new Qe(new Xt(Ft,At),of(af(!0)));c.position.set(Ft/2,0,1e-4),r.add(c);let l=[uf(n,-Ft+yn.outer),uf(r,yn.inner)],u=new In,h=new qt({color:new Ee("#8a6a32"),roughness:.35,metalness:.9}),f=new Qe(new Rn(.0016,.0016,.09,8),h);f.position.set(0,.045,.02),f.rotation.x=.45;let d=new Qe(new ar(.011,.016,16,1,!0),h);d.position.set(0,.088,.042),d.rotation.x=Math.PI*.72;let p=new Qe(new or(.0045,12,8),new Wt({color:new Ee("#fff1d0")}));return p.position.set(0,.085,.045),u.add(f,d,p),u.position.set(0,At/2+.002,0),u.visible=!1,e.add(u),{group:e,parts:{leftPaper:o,rightPaper:c,sides:l,lamp:u,coverMat:t}}}function hf(s){let e=s.page,t=Ne.sections[e.s],i=vn[pe.size].em*Ra,n=e.first&&t.heading?pf*i:0;s.body.position.y=Ll-n+e.line*i,s.body.clipRect=[-.01,-(e.line+e.n)*i-2e-4,ai+.01,-e.line*i+2e-4],s.body.visible=e.n>0}function df(s,e){let t=st[e],{body:i,heading:n,head:r,folio:a}=s;if(!t){i.visible=n.visible=r.visible=a.visible=!1;return}let o=Ne.sections[t.s],c=vn[pe.size],l=`${Ne.key}|${t.s}|${pe.size}`;s.page=t,s.key!==l?(s.key=l,s.ready=!1,i.visible=!1,i.text=o.text||" ",i.fontSize=c.em,i.styleRanges=gf(o),i.sync(()=>{s.key===l&&(s.ready=!0,hf(s))})):s.ready&&hf(s),n.visible=t.first&&!!o.heading,n.visible&&(n.text=o.heading,n.fontSize=Math.max(.0068,c.em*1.55),n.sync());let u=s.xLeft<0;r.visible=!t.first,r.text=(u?Ne.title:o.title||Ne.title).toUpperCase(),r.sync(),a.visible=!0,a.text=String(e+1),a.sync()}function Pl(s){!Ne||!st.length||(pe.spread=Math.max(0,Math.min(pe.spread,Math.ceil(st.length/2)-1)),df(s.sides[0],pe.spread*2),df(s.sides[1],pe.spread*2+1),Fn())}function vf(){return`readingLab:pos:${Ne.key}`}var yf=null;function Dl(s=!0){if(!Ne||!st.length||Ne.placeholder||!oi)return;let e={...oi,size:pe.size,at:Date.now()};try{localStorage.setItem(vf(),JSON.stringify(e))}catch{}s&&yf?.(Ne,e)}function Tx(){try{let s=JSON.parse(localStorage.getItem(vf())||"null");if(s&&Number.isInteger(s.s)&&s.s<Ne.sections.length)return s}catch{}return null}function Fn(){let s=document.getElementById("reading-lab-state");if(!s)return;let e=[];if(Ne&&!Ne.placeholder){let t="";if(st.length){let i=st[pe.spread*2],n=st[pe.spread*2+1];t=`: ${(n&&n.s!==i.s&&n.first?Ne.sections[n.s]:Ne.sections[i.s]).heading||"untitled section"}, page ${pe.spread*2+1} of ${st.length}`}e.push(`${Ne.title}${t}`)}pe.status?e.push(pe.status):pe.saveNote&&Ne&&!Ne.placeholder&&e.push(pe.saveNote),s.textContent=e.join(`
`)}function Ia(s){let e=pe.floor?.09:0,t=pe.bookLight?.32:0;for(let i of[s.leftPaper.material,s.rightPaper.material])i.emissiveIntensity=e+t,i.emissive.setRGB(1,pe.bookLight?.93:1,pe.bookLight?.8:1);s.lamp.visible=pe.bookLight,Fn()}async function Ax(){let s=await xx(),{group:e,parts:t}=Mx(s),i=s.scene.getObjectByName("Open_Book"),n=new se(-1.33,.4885,.84),r=new mt().setFromEuler(new Ht(-Math.PI/2,.314,0,"YXZ"));i&&(i.visible=!1),e.position.copy(n),e.quaternion.copy(r),s.scene.add(e),Ia(t);let a=async O=>{let z=++sf;pe.status="Laying out the pages\u2026",Fn();let ee=await cf(pe.size);if(z!==sf)return;Fi=ee,st=wx(pe.size),oi=O,pe.spread=Math.floor(lf(O)/2),pe.status="",Pl(t),Dl(!1);let Q=Ne;for(let ae=0;ae<vn.length;ae++)Ne===Q&&await cf(ae)},o=null,c=0,l=async O=>{clearTimeout(c);let z=o;if(o=null,!z||!z.book.libraryId||!Al())return;let{book:ee,place:Q}=z,ae=ee.sections[Q.s],le=ee.sections.slice(0,Q.s).reduce((ue,_e)=>ue+_e.text.length,0)+Q.c;try{await tf(ee.libraryId,{percentage:Math.min(100,Math.floor(le/ee.chars*100)),currentChapter:ae.heading||"",currentCfi:ae.spineHref||"",cabin:Q},O),pe.saveNote=`Place saved at ${new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`}catch(ue){console.warn("Reading test: progress not saved to the library",ue),pe.saveNote="Progress saved on this device only (the library could not be reached)"}Fn()};yf=(O,z)=>{O.libraryId&&(o&&o.book!==O&&l(),o={book:O,place:z},clearTimeout(c),c=setTimeout(l,2500))},addEventListener("visibilitychange",()=>document.hidden&&l({keepalive:!0})),addEventListener("pagehide",()=>l({keepalive:!0}));let u=async O=>{let z=Tx(),ee=z?{...z,at:z.at||0}:null;if(O.libraryId&&Al())try{let Q=await ef(O.libraryId),ae=Q.cabin&&Number.isInteger(Q.cabin.s)&&Q.cabin.s<O.sections.length?Q.cabin:null;ae&&(!ee||ae.at>ee.at)&&(ee=ae);let le=Q.lastRead||0;if(Q.currentCfi&&le>(ae?.at||0)+1e4&&le>(ee?.at||0)){let ue=O.sectionOfCfi(Q.currentCfi);ue>=0&&(ee={s:ue,c:0,size:ee?.size,at:le})}}catch(Q){console.warn("Reading test: could not read progress from the library",Q)}return ee},h=new Map,f=0,d=async(O,z)=>{let ee=++f;pe.status=`Opening ${z||"the book"}\u2026`,Fn(),l();try{let Q=null,ae=O&&typeof O=="object"&&"library"in O?O:null;if(ae){if(ae.library?Jd()!=="signed-in"?Q=Gs(ae,"signed-out"):Q=h.get(ae.library):Q=Gs(ae,"no-book"),!Q){let ue=performance.now();Q=await xc(await $d(ae.library)),Q.libraryId=ae.library,Q.key=`library:${ae.library}`,Q.parseMs=performance.now()-ue,h.set(ae.library,Q)}}else if(Q=typeof O=="string"?h.get(O):O?.sections?O:null,!Q){let ue=typeof O=="string"?await fetch(O).then(Ae=>{if(!Ae.ok)throw new Error(`Could not download the epub (${Ae.status})`);return Ae.arrayBuffer()}):O,_e=performance.now();Q=await xc(ue),Q.key=`${Q.title}|${Q.author}|${Q.chars}`,Q.parseMs=performance.now()-_e,typeof O=="string"&&h.set(O,Q)}if(ee!==f)return;Ne=Q,Ne.entry=ae,st=[],Fi=null,pe.saveNote="";let le=await u(Q);if(ee!==f)return;le&&vn[le.size]&&(pe.size=le.size),await a(le?{s:le.s,c:le.c}:{s:Ne.start,c:0})}catch(Q){if(console.error("Reading test: could not open the book",Q),ee!==f)return;let ae=O&&typeof O=="object"&&"library"in O?O:null;if(ae)return d(Gs({...ae,error:Q.message},"error"),z);pe.status=`Could not open the book: ${Q.message}`,Fn()}},p=O=>{if(!st.length)return;let z=pe.spread;pe.spread+=O,Pl(t),pe.spread!==z&&(oi=Ex(pe.spread),Dl())},m=O=>{if(!Ne)return;let z=oi||{s:Ne.start,c:0};pe.size=(O+vn.length)%vn.length,a(z)},v=()=>s.pull?.()??null,y={source:bc,name:bc.title},x="reading-book",b=1,w=new mt().setFromEuler(new Ht(-.35,0,0)),T=new se(0,-At/2+.015,.01),R=null,M=null,C=new Map,H=new se,S={on:!1,pos:new se,quat:new mt},F=()=>s.scene.getObjectByName("Pull_Books"),g=()=>R?R.item:M,L=(O,z=O.pivot.position,ee=O.pivot.quaternion)=>{S.on=!0,S.pos.copy(z),S.quat.copy(ee),O.spin.set(0,0,0)},B=()=>{if(R)return ie();M&&M.state!=="home"&&v()?.home(x)},N=(O,z)=>z.length()>b||O.pivot.position.distanceTo(O.home.pos)<.3?(B(),!0):(O.state="floating",O.anchor.copy(O.pivot.position),L(O),!0),j=()=>{let O=v();if(!O)return null;let z=new Qe(new Xn(Ft*2+.02,At+.012,.03),new Wt({visible:!1}));z.name="ReadingLab_BookProxy",z.position.copy(n),z.quaternion.copy(r),s.scene.add(z),z.updateMatrixWorld(!0);let ee=O.register([z],{id:x,zone:s.zoneOfPoint?.(n)??"always",gripPoint:T,gripRotation:w,onRelease:N});return ee?(ee.pivot.position.copy(n),ee.pivot.quaternion.copy(r),z.position.set(0,0,0),z.quaternion.identity(),ee.home.pos.copy(n),ee.home.quat.copy(r),ee.pivot.updateMatrixWorld(!0),ee):null},Y=new se(0,1,0),re=new se,D=new mt,I=new se,P=new ct,k=new mt,V=()=>{let O=v(),z=g();if(!O||!z)return;let ee=s.renderer.xr.isPresenting?s.renderer.xr.getCamera():s.camera;ee.updateMatrixWorld(),ee.matrixWorld.decompose(re,D,I),I.set(0,0,-1).applyQuaternion(D).setY(0),I.lengthSq()<1e-4&&I.set(0,0,-1),I.normalize(),H.copy(re).addScaledVector(I,.42).addScaledVector(Y,-.17),P.lookAt(re,H,Y),k.setFromRotationMatrix(P),O.place(z.id,H,k),L(z,H,k)},te=O=>O?V():B(),Z=null,ne=O=>{let z=s.renderer.xr;O&&Z===null?(Z=z.getFoveation?.()??1,z.setFoveation(0)):!O&&Z!==null&&(z.setFoveation(Z),Z=null)},$=async O=>{let z=v(),ee=vh(O.id)||{slug:O.id,title:O.id,author:"",color:"#5a1f1b"};R&&ie(),M&&(z.setActive(x,!1),M.pivot.position.copy(M.home.pos),M.pivot.quaternion.copy(M.home.quat)),R={item:O,slug:O.id,saved:{gripRotation:O.gripRotation,gripPoint:O.gripPoint,onRelease:O.onRelease,homeSnap:O.homeSnap}},Object.assign(O,{gripRotation:w.clone(),gripPoint:T.clone(),onRelease:N,homeSnap:!0}),(O.state==="held"||O.state==="flying")&&O.holdRel.copy(w),F()?.setVisibleAt?.(O.batchIndex,!1),S.on=!1,t.coverMat.color.set(ee.color),i&&(i.visible=!0),pe.fromShelf=ee.title,await d({...ee,library:ee.library||null},ee.title)},ie=()=>{let O=v(),{item:z,slug:ee,saved:Q}=R;R=null,pe.fromShelf=null,Object.assign(z,Q),F()?.setVisibleAt?.(z.batchIndex,!0),z.state!=="home"&&z.state!=="homing"&&O.home(ee),M&&O.setActive(x,!0),S.on=!1,t.coverMat.color.copy(mf),i&&(i.visible=!1),y.source&&d(y.source,y.name),Fn()},oe=(O,z)=>{let ee=v();if(!ee)return;let Q=O.xr.isPresenting;(Q?O.xr.getCamera():s.camera).getWorldPosition(re);for(let le of ee.items){if(le.batchIndex===void 0||le.state!=="held"||!le.active||le===R?.item){C.delete(le);continue}if(!(Q?le.pivot.getWorldPosition(H).distanceTo(re)<.45:!0)){C.delete(le);continue}if(!C.has(le))C.set(le,z);else if(z-C.get(le)>(Q?400:600)){C.clear(),$(le);return}}},he=performance.now(),ce={left:{down:!1},right:{down:!1}},_=0,K=(O,z)=>{let ee=!1;for(let Q of O.inputSources){let ae=ce[Q.handedness];if(!ae||!Q.gamepad)continue;let le=!!Q.gamepad.buttons[1]?.pressed;if(le&&!ae.down){ee=!0,Object.assign(ae,{down:!0,t:z,valid:pe.held&&z-pe.pickedAt>300,chord:!1,before:g()?.state});let ue=ce[Q.handedness==="left"?"right":"left"];ae.valid&&ue.down&&ue.valid&&z-ue.t<400&&(ae.chord=ue.chord=!0,m(pe.size+1))}else if(!le&&ae.down){ae.down=!1;let ue=z-ae.t<350;ae.valid&&ue&&!ae.chord&&pe.held&&g()?.state===ae.before&&p(Q.handedness==="left"?-1:1)}}ee&&(_=0)},q=new Ee(1,.72,.42),A=new Nt;A.setAttribute("position",new nt([0,0,0,0,0,0,0,0,0],3));let E=new Qe(A,new Wt({colorWrite:!1,depthWrite:!1,depthTest:!1}));E.frustumCulled=!1,E.onBeforeRender=O=>{let z=performance.now();if(z-he<2)return;he=z,!M&&v()&&(M=j());let ee=O.xr.isPresenting?O.xr.getSession():null;ee&&K(ee,z),oe(O,z),R&&(R.item.state==="homing"||R.item.state==="home")&&ie(),_&&z-_>120&&(_=0,pe.held&&p(1));let Q=g();Q&&(Q.state==="floating"?(S.on||L(Q),e.position.copy(S.pos),e.quaternion.copy(S.quat)):(S.on=!1,e.position.copy(Q.pivot.position),e.quaternion.copy(Q.pivot.quaternion)),t.coverMat.emissive.copy(q).multiplyScalar((Q.glowK||0)*.6));let ae=!!R||!!M&&M.state!=="home";ae!==pe.held&&(pe.held=ae,ae&&(pe.pickedAt=z),ne(ae),Fn())},s.scene.add(E),s.ACTIONS.readingLab=()=>{if(s.renderer.xr.isPresenting){pe.held&&(_=performance.now());return}pe.held?p(1):V()},s.usables.push({obj:e,action:"readingLab"}),addEventListener("keydown",O=>{O.repeat&&!/Arrow|Page/.test(O.key)||O.target?.tagName!=="INPUT"&&(O.key==="1"||O.key==="2"||O.key==="3"?m(Number(O.key)-1):O.key==="h"||O.key==="H"?te(!pe.held):O.key==="b"||O.key==="B"?(pe.bookLight=!pe.bookLight,Ia(t)):O.key==="p"||O.key==="P"?(pe.floor=!pe.floor,Ia(t)):O.key==="o"||O.key==="O"?U?.click():pe.held&&(O.key==="ArrowRight"||O.key==="PageDown"||O.key==="]")?p(1):pe.held&&(O.key==="ArrowLeft"||O.key==="PageUp"||O.key==="[")&&p(-1))});let U=document.getElementById("reading-lab-file"),W=O=>{O&&(R&&ie(),y.source=O,y.name=O.name,d(O,O.name))};U?.addEventListener("change",()=>W(U.files[0])),document.getElementById("reading-lab-open")?.addEventListener("click",()=>U?.click()),addEventListener("dragover",O=>O.preventDefault()),addEventListener("drop",O=>{O.preventDefault(),W([...O.dataTransfer?.files||[]].find(z=>/\.epub$/i.test(z.name)))});let J=document.getElementById("reading-lab-signin"),G=document.getElementById("reading-lab-signin-note");J?.addEventListener("click",()=>Kd().catch(O=>{G&&(G.textContent=`Sign-in failed: ${O.code||O.message}`)})),Cl(O=>{J&&(J.hidden=!!O),G&&(G.textContent=O?`Books from your library (${O.email})`:"Your books open once you sign in.");let z=Ne?.entry;z&&(Ne.placeholder==="signed-out"?O:!O&&z.library)&&d(z,z.title)}),window.__readingLab={state:pe,openShelf:O=>{let z=v()?.item(O);z&&$(z)},closeShelf:()=>R&&ie(),flush:l,book:e,get epub(){return Ne},get pages(){return st},get layoutMs(){return Fi?.ms},open:d,turn:p,setSize:m,goTo:(O,z=0)=>{oi={s:O,c:z},pe.spread=Math.floor(lf(oi)/2),Pl(t),Dl()},hold:te,get item(){return g()},setLight:({floor:O=pe.floor,bookLight:z=pe.bookLight}={})=>{pe.floor=O,pe.bookLight=z,Ia(t)},ready:!0};let X=new URLSearchParams(location.search).get("epub");X&&(y.source=X,y.name=X.split("/").pop()),await new Promise(O=>{let z=Cl(()=>{queueMicrotask(()=>z()),O()})}),await d(y.source,y.name)}Ax().catch(s=>console.error("Reading test failed:",s));
/*! Bundled license information:

jszip/dist/jszip.min.js:
  (*!
  
  JSZip v3.10.2 - A JavaScript class for generating and reading zip files
  <http://stuartk.com/jszip>
  
  (c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
  Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.
  
  JSZip uses the library pako released under the MIT license :
  https://github.com/nodeca/pako/blob/main/LICENSE
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

troika-three-text/dist/troika-three-text.esm.js:
  (*!
  Custom build of Typr.ts (https://github.com/fredli74/Typr.ts) for use in Troika text rendering.
  Original MIT license applies: https://github.com/fredli74/Typr.ts/blob/master/LICENSE
  *)
  (*!
  Custom bundle of woff2otf (https://github.com/arty-name/woff2otf) with fflate
  (https://github.com/101arrowz/fflate) for use in Troika text rendering. 
  Original licenses apply: 
  - fflate: https://github.com/101arrowz/fflate/blob/master/LICENSE (MIT)
  - woff2otf.js: https://github.com/arty-name/woff2otf/blob/master/woff2otf.js (Apache2)
  *)
  (*!
  Custom bundle of @unicode-font-resolver/client v1.0.2 (https://github.com/lojjic/unicode-font-resolver)
  for use in Troika text rendering. 
  Original MIT license applies
  *)

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/logger/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
@firebase/component/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
firebase/app/dist/esm/index.esm.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
