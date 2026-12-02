const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.List,
		C3.Plugins.Sprite,
		C3.Plugins.List.Cnds.OnSelectionChanged,
		C3.Plugins.Sprite.Acts.SetAnimFrame,
		C3.Plugins.List.Exps.SelectedIndex
	];
};
self.C3_JsPropNameTable = [
	{List: 0},
	{Sprite: 0},
	{Sprite2: 0}
];

self.InstanceType = {
	List: class extends self.IListInstance {},
	Sprite: class extends self.ISpriteInstance {},
	Sprite2: class extends self.ISpriteInstance {}
}