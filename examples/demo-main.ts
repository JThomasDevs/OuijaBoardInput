import { mount } from 'svelte';
import DemoApp from './DemoApp.svelte';

const target = document.getElementById('app');

if (!target) {
	throw new Error('Demo root #app not found.');
}

mount(DemoApp, { target });
