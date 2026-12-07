/* Tight original-art palm mask only. Does not touch transforms, parenting,
 * source footage, timing, mouth, spoon, sleeve, project open/save/render.
 * The contour was traced from the original 832x467 source skin component,
 * retaining its dark outer contour and all visible finger scallops.
 */
function fixWinterPalmV1(c, log) {
    function note(s) {
        if (!log) return;
        if (typeof log === 'function') log(s);
        else if (log.writeln) log.writeln(s);
        else if (log.push) log.push(s);
    }
    if (!c || !(c instanceof CompItem) || c.width !== 832 || c.height !== 467)
        throw new Error('fixWinterPalmV1 requires the existing 832x467 winter rig.');
    var palm = null, count = 0;
    for (var i = 1; i <= c.numLayers; i++) {
        var layer = c.layer(i);
        if (layer.name.indexOf('\u5c0f\u65f6\u5b8c\u6574\u63e1\u52fa\u624b\u638c') >= 0) {
            palm = layer; count++;
        }
    }
    if (!palm || count !== 1)
        throw new Error('Expected one original winter palm layer; found ' + count + '.');
    var vertices = [[597.5,271.5],[608.5,271.5],[608.5,272.5],[611.5,272.5],[611.5,273.5],[614.5,273.5],[614.5,274.5],[618.5,275.5],[618.5,276.5],[619.5,276.5],[619.5,282.5],[618.5,282.5],[618.5,283.5],[615.5,283.5],[615.5,284.5],[617.5,284.5],[617.5,285.5],[619.5,285.5],[619.5,286.5],[621.5,287.5],[621.5,293.5],[619.5,294.5],[619.5,295.5],[620.5,295.5],[620.5,299.5],[618.5,300.5],[618.5,307.5],[617.5,307.5],[615.5,310.5],[611.5,311.5],[611.5,317.5],[610.5,317.5],[610.5,318.5],[612.5,318.5],[612.5,323.5],[611.5,323.5],[610.5,327.5],[609.5,327.5],[607.5,330.5],[602.5,331.5],[602.5,332.5],[595.5,332.5],[595.5,331.5],[592.5,331.5],[592.5,330.5],[590.5,330.5],[590.5,329.5],[589.5,329.5],[589.5,328.5],[586.5,326.5],[586.5,324.5],[585.5,324.5],[585.5,314.5],[586.5,314.5],[586.5,312.5],[587.5,312.5],[587.5,309.5],[586.5,309.5],[586.5,307.5],[585.5,307.5],[585.5,303.5],[584.5,303.5],[584.5,299.5],[583.5,299.5],[583.5,285.5],[584.5,285.5],[584.5,281.5],[585.5,281.5],[585.5,279.5],[586.5,279.5],[586.5,277.5],[587.5,277.5],[588.5,275.5],[590.5,275.5],[591.5,273.5],[593.5,273.5],[593.5,272.5],[597.5,272.5]];
    var incoming = [], outgoing = [];
    for (var v = 0; v < vertices.length; v++) {
        incoming.push([0,0]); outgoing.push([0,0]);
    }
    var contour = new Shape();
    contour.vertices = vertices; contour.closed = true;
    contour.inTangents = incoming; contour.outTangents = outgoing;
    var masks = palm.property('ADBE Mask Parade'), mask;
    if (masks.numProperties) mask = masks.property(1);
    else mask = masks.addProperty('ADBE Mask Atom');
    // Reacquire indexed mask groups after potential addProperty.
    mask = palm.property('ADBE Mask Parade').property(1);
    mask.name = '\u51ac\u81f3\u624b\u638c\u539f\u753b\u7d27\u8f6e\u5ed3_\u4fdd\u7559\u6307\u5f62\u4e0e\u8155';
    var path = mask.property('ADBE Mask Shape');
    if (path.canSetExpression) path.expression = '';
    while (path.numKeys) path.removeKey(path.numKeys);
    path.setValue(contour); mask.maskMode = MaskMode.ADD;
    mask.property('ADBE Mask Feather').setValue([0.18,0.18]);
    var expansion = mask.property('ADBE Mask Offset');
    if (expansion) {
        while (expansion.numKeys) expansion.removeKey(expansion.numKeys);
        expansion.setValue(0);
    }
    c.comment += '\nWinter palm V1: tight source-space hand mask; original dark outline, finger scallops and wrist retained; transforms untouched.';
    note('Winter palm mask updated: ' + palm.name + '; ' + vertices.length +
        ' source-space vertices; bbox 583..622 x 271..333; feather 0.18px.');
    return {layer:palm.name,vertices:vertices.length,sourceBounds:[583,271,622,333]};
}
