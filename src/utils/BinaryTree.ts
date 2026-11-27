// compareFunction to use in sorting etc
// See https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort#comparefn
export interface compareFunction<T> {
	(a: T | null, b: T | null): number;
}

export class BinaryTree<T> {
	public value: T | null;
	public left: BinaryTree<T> | null;
	public right: BinaryTree<T> | null;

	public compare: compareFunction<T>;
	public merge: (existingValue: T, newValue: T) => T;

	constructor(
		value: T,
		sortFunction: compareFunction<T>,
		mergeFunction?: (existingValue: T, newValue: T) => T
	) {
		this.value = value ?? null;
		this.compare = sortFunction;
		this.merge = mergeFunction ?? ((a, b) => a);
		this.left = null;
		this.right = null;
	}

	insert(value: T) {
		if (this.value == null) {
			return (this.value = value);
		}
		const diff = this.compare(this.value, value);
		if (diff === 0 && this.merge) {
			this.value = this.merge(this.value, value);
		} else if (diff <= 0) {
			if (this.left == null) {
				this.left = new BinaryTree<T>(value, this.compare, this.merge);
			} else {
				this.left.insert(value);
			}
		} else if (diff > 0) {
			if (this.right == null) {
				this.right = new BinaryTree<T>(value, this.compare, this.merge);
			} else {
				this.right.insert(value);
			}
		}
	}

	has(value: T): boolean {
		if (this.value == null) {
			return false;
		}
		const diff = this.compare(this.value, value);
		if (diff === 0) {
			return true;
		}
		if (diff < 0 && this.left) {
			return this.left.has(value);
		}
		if (diff > 0 && this.right) {
			return this.right.has(value);
		}
		return false;
	}

	depthFirst(callback: (value: T) => T) {
		if (this.value === null) {
			return;
		}
		if (this.left !== null) {
			this.left.depthFirst(callback);
		}
		callback(this.value);
		if (this.right !== null) {
			this.right.depthFirst(callback);
		}
	}

	rebalance() {
		if (this.value == null) {
			return;
		}
		if (
			this.left instanceof BinaryTree &&
			this.left.value &&
			this.compare(this.left.value, this.value) === 0
		) {
			this.merge(this.value, this.left.value);
		}
	}
}
